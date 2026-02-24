import streamlit as st
import yfinance as yf
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from sklearn.preprocessing import MinMaxScaler
from sklearn.metrics import mean_squared_error
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense
import math

# =============================
# Page Config
# =============================
st.set_page_config(page_title="QuantAI", layout="wide")
st.title("📈 QuantAI - Real-Time Stock Prediction & Trading Simulation")

# =============================
# Load Data
# =============================
@st.cache_data
def load_data(ticker):
    data = yf.download(ticker, period="7d", interval="1m", progress=False)
    data.dropna(inplace=True)
    return data

ticker = st.text_input("Enter Stock Ticker (Example: AAPL)", "AAPL")

if st.button("Run QuantAI"):

    data = load_data(ticker)

    if len(data) < 100:
        st.error("Not enough data. Try another stock.")
        st.stop()

    st.subheader("Latest Market Data")
    st.dataframe(data.tail())

    # =============================
    # Feature Engineering
    # =============================
    data['MA_5'] = data['Close'].rolling(5).mean()
    data['Return'] = data['Close'].pct_change()
    data['Volatility'] = data['Return'].rolling(5).std()
    data.dropna(inplace=True)

    st.subheader("Stock Price Chart")
    st.line_chart(data['Close'])

    # =============================
    # Prepare Data for LSTM
    # =============================
    scaler = MinMaxScaler()
    scaled_data = scaler.fit_transform(data[['Close']])

    X, y = [], []

    for i in range(60, len(scaled_data)):
        X.append(scaled_data[i-60:i])
        y.append(scaled_data[i])

    X = np.array(X)
    y = np.array(y)

    # Train/Test Split
    split = int(0.8 * len(X))
    X_train, X_test = X[:split], X[split:]
    y_train, y_test = y[:split], y[split:]

    # =============================
    # Build LSTM Model
    # =============================
    model = Sequential([
        LSTM(50, return_sequences=True, input_shape=(X_train.shape[1], 1)),
        LSTM(50),
        Dense(1)
    ])

    model.compile(optimizer='adam', loss='mse')

    with st.spinner("Training LSTM Model..."):
        model.fit(X_train, y_train, epochs=5, batch_size=32, verbose=0)

    # =============================
    # Predictions
    # =============================
    predictions = model.predict(X_test)
    predictions = scaler.inverse_transform(predictions)
    actual = scaler.inverse_transform(y_test)

    rmse = math.sqrt(mean_squared_error(actual, predictions))

    st.subheader("Model Accuracy")
    st.write("RMSE:", round(rmse, 4))

    # =============================
    # Trading Simulation
    # =============================
    def generate_signal(current, predicted):
        diff = predicted - current
        threshold = 0.3
        if diff > threshold:
            return "BUY"
        elif diff < -threshold:
            return "SELL"
        return "HOLD"

    capital = 100000
    shares = 0

    for i in range(len(predictions)):
        current_price = actual[i][0]
        predicted_price = predictions[i][0]
        signal = generate_signal(current_price, predicted_price)

        if signal == "BUY" and capital > current_price:
            shares += 1
            capital -= current_price

        elif signal == "SELL" and shares > 0:
            shares -= 1
            capital += current_price

    final_value = capital + shares * actual[-1][0]
    profit = final_value - 100000

    st.subheader("Trading Results")
    st.write("Initial Capital: ₹100000")
    st.write("Final Portfolio Value: ₹", round(final_value, 2))
    st.write("Total Profit/Loss: ₹", round(profit, 2))

    # =============================
    # Plot Results
    # =============================
    st.subheader("Actual vs Predicted Prices")

    fig = plt.figure()
    plt.plot(actual, label="Actual Price")
    plt.plot(predictions, label="Predicted Price")
    plt.legend()
    st.pyplot(fig)

    # =============================
    # Latest Signal
    # =============================
    latest_current = actual[-1][0]
    latest_predicted = predictions[-1][0]
    latest_signal = generate_signal(latest_current, latest_predicted)
    confidence = abs(latest_predicted - latest_current) / latest_current

    st.subheader("Latest Trading Signal")
    st.write("Signal:", latest_signal)
    st.write("Confidence Score:", round(confidence, 4))

    st.success("QuantAI Execution Completed 🚀")
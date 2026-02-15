// src/api/weatherApi.js

import axios from "axios";

// 🔹 Axios instance
const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
});

// 🔹 Attach JWT automatically
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ===================================
// 🌦 WEATHER APIs
// ===================================

// 🌤 Get Current Weather (based on farmer location)
export const getCurrentWeather = async () => {
  try {
    const response = await API.get("/weather/current/");
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Failed to fetch weather data" };
  }
};

// 💧 Get Irrigation Recommendation
export const getIrrigationSuggestion = async () => {
  try {
    const response = await API.get("/weather/irrigation/");
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Failed to fetch irrigation suggestion" };
  }
};

// 📅 Get Weather Forecast (Optional Advanced Feature)
export const getWeatherForecast = async () => {
  try {
    const response = await API.get("/weather/forecast/");
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Failed to fetch forecast" };
  }
};

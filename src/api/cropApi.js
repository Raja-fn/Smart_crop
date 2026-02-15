// src/api/cropApi.js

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
// 🌾 CROP APIs
// ===================================

// 🌱 Get Crop Recommendation
export const getCropRecommendation = async (cropData) => {
  try {
    const response = await API.post("/crops/recommend/", cropData);
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Crop recommendation failed" };
  }
};

// 📜 Get Prediction History (for Dashboard)
export const getCropHistory = async () => {
  try {
    const response = await API.get("/crops/history/");
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Failed to fetch crop history" };
  }
};

// 🔎 Get Single Prediction by ID (Optional)
export const getCropPredictionById = async (id) => {
  try {
    const response = await API.get(`/crops/history/${id}/`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Failed to fetch prediction details" };
  }
};

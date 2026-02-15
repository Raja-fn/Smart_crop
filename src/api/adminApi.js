// src/api/adminApi.js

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
// 🛠 ADMIN APIs
// ===================================

// 📊 Get Admin Dashboard Summary
export const getAdminSummary = async () => {
  try {
    const response = await API.get("/admin/summary/");
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Failed to fetch summary" };
  }
};

// 🌾 Get Top Recommended Crops
export const getTopCrops = async () => {
  try {
    const response = await API.get("/admin/top-crops/");
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Failed to fetch top crops" };
  }
};

// 🦠 Get Disease Statistics
export const getDiseaseStats = async () => {
  try {
    const response = await API.get("/admin/disease-stats/");
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Failed to fetch disease stats" };
  }
};

// 👨‍🌾 Get All Farmers List
export const getAllFarmers = async () => {
  try {
    const response = await API.get("/admin/farmers/");
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Failed to fetch farmers" };
  }
};

// 🚫 Delete Farmer (Optional Feature)
export const deleteFarmer = async (farmerId) => {
  try {
    const response = await API.delete(`/admin/farmers/${farmerId}/`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Failed to delete farmer" };
  }
};

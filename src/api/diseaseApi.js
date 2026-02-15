// src/api/diseaseApi.js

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
// 🦠 DISEASE APIs
// ===================================

// 🌿 Upload Leaf Image & Predict Disease
export const predictDisease = async (imageFile) => {
  try {
    const formData = new FormData();
    formData.append("image", imageFile);

    const response = await API.post(
      "/disease/predict/",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Disease prediction failed" };
  }
};

// 📜 Get Disease Prediction History
export const getDiseaseHistory = async () => {
  try {
    const response = await API.get("/disease/history/");
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Failed to fetch disease history" };
  }
};

// 🔎 Get Single Disease Prediction
export const getDiseaseById = async (id) => {
  try {
    const response = await API.get(`/disease/history/${id}/`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Failed to fetch prediction details" };
  }
};

// ❌ Delete Disease Record (Optional)
export const deleteDiseaseRecord = async (id) => {
  try {
    const response = await API.delete(`/disease/history/${id}/`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Failed to delete record" };
  }
};

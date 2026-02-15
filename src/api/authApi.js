// src/api/authApi.js

import axios from "axios";

// 🔹 Base URL (change in production)
const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
});

// 🔹 Attach access token automatically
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

// ==============================
// 🔐 AUTH FUNCTIONS
// ==============================

// 🟢 Register
export const registerUser = async (userData) => {
  try {
    const response = await API.post("/accounts/register/", userData);
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Registration failed" };
  }
};

// 🟢 Login
export const loginUser = async (credentials) => {
  try {
    const response = await API.post("/accounts/login/", credentials);

    const { access, refresh, user } = response.data;

    // Store tokens
    localStorage.setItem("access_token", access);
    localStorage.setItem("refresh_token", refresh);

    return user;
  } catch (error) {
    throw error.response?.data || { error: "Login failed" };
  }
};

// 🟢 Logout
export const logoutUser = () => {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
};

// 🟢 Get Current Logged-in User
export const getCurrentUser = async () => {
  try {
    const response = await API.get("/accounts/me/");
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Failed to fetch user" };
  }
};

// ==============================
// 🌾 App Information
// ==============================
export const APP_NAME = "SmartCrop AI";
export const APP_VERSION = "1.0.0";


// ==============================
// 🌍 Supported Languages
// ==============================
export const SUPPORTED_LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" }
];

export const DEFAULT_LANGUAGE = "en";


// ==============================
// 👤 User Roles
// ==============================
export const ROLES = {
  FARMER: "farmer",
  ADMIN: "admin"
};


// ==============================
// 🔗 API Configuration
// ==============================
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";


// ==============================
// 📊 Confidence Thresholds
// ==============================
export const CONFIDENCE_LEVELS = {
  HIGH: 80,
  MODERATE: 50
};


// ==============================
// 🌾 Dashboard Routes
// ==============================
export const ROUTES = {
  LOGIN: "/login",
  REGISTER: "/register",
  DASHBOARD: "/dashboard",
  WEATHER: "/weather",
  PROFILE: "/profile",
  ADMIN: "/admin"
};

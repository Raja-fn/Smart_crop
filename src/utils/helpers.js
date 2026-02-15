// ==============================
// 🔠 Capitalize First Letter
// ==============================
export const capitalize = (text = "") => {
  return text.charAt(0).toUpperCase() + text.slice(1);
};


// ==============================
// 📊 Get Confidence Level Label
// ==============================
export const getConfidenceLevel = (value = 0) => {
  if (value >= 80) return "high";
  if (value >= 50) return "moderate";
  return "low";
};


// ==============================
// 📊 Format Percentage
// ==============================
export const formatPercentage = (value = 0) => {
  return `${Math.round(value)}%`;
};


// ==============================
// 🌦 Format Temperature
// ==============================
export const formatTemperature = (value, unit = "C") => {
  if (value === null || value === undefined) return "--";
  return `${value}°${unit}`;
};


// ==============================
// 📅 Format Date
// ==============================
export const formatDate = (date) => {
  if (!date) return "--";

  return new Date(date).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};


// ==============================
// 🔢 Safe Number Formatter
// ==============================
export const safeNumber = (value, fallback = 0) => {
  const num = Number(value);
  return isNaN(num) ? fallback : num;
};

import React from "react";
import { useLanguage } from "../context/LanguageContext";

const LanguageToggle = () => {
  const { language, setLanguage } = useLanguage();

  const languages = [
    { code: "en", label: "English" },
    { code: "hi", label: "हिन्दी" },
  ];

  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
      backgroundColor: "#f3f4f6",
      padding: "0.25rem",
      borderRadius: "9999px",
      boxShadow: "0 1px 2px rgba(0,0,0,0.05)"
    }}>
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => setLanguage(lang.code)}
          style={{
            padding: "0.25rem 1rem",
            borderRadius: "9999px",
            fontSize: "0.875rem",
            fontWeight: "500",
            border: "none",
            cursor: "pointer",
            transition: "all 0.3s",
            backgroundColor: language === lang.code ? "#22c55e" : "transparent",
            color: language === lang.code ? "white" : "#4b5563"
          }}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
};

export default LanguageToggle;


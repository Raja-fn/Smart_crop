import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

// Context Providers (paths corrected to resolve to src/context)
import { AuthProvider } from "./context/AuthContext.jsx";
import { LanguageProvider } from "./context/LanguageContext.jsx";

// Global styles (file created alongside this file)
import "./index.css";

const root = document.getElementById("root");
if (!root) {
  console.error("Root element not found!");
}

createRoot(root).render(
  <React.StrictMode>
    <AuthProvider>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </AuthProvider>
  </React.StrictMode>
);

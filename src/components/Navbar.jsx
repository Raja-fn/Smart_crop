import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../context/hooks/useAuth";
import LanguageToggle from "./LanguageToggle";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={{
      backgroundColor: "white",
      padding: "1rem",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
      width: "100%",
      boxSizing: "border-box"
    }}>
      {/* Logo */}
      <Link
        to="/dashboard"
        style={{
          fontSize: "1.25rem",
          fontWeight: "bold",
          color: "#16a34a",
          textDecoration: "none"
        }}
      >
        🌾 SmartCrop AI
      </Link>

      {/* Desktop Menu */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "1.5rem"
      }}>
        <Link
          to="/dashboard"
          style={{
            color: "#4b5563",
            textDecoration: "none"
          }}
        >
          Dashboard
        </Link>

        <Link
          to="/weather"
          style={{
            color: "#4b5563",
            textDecoration: "none"
          }}
        >
          Weather
        </Link>

        <Link
          to="/profile"
          style={{
            color: "#4b5563",
            textDecoration: "none"
          }}
        >
          Profile
        </Link>

        <LanguageToggle />

        {user && (
          <button
            onClick={handleLogout}
            style={{
              backgroundColor: "#ef4444",
              color: "white",
              padding: "0.5rem 1rem",
              borderRadius: "0.5rem",
              border: "none",
              cursor: "pointer"
            }}
          >
            Logout
          </button>
        )}
      </div>

      {/* Mobile Menu Button */}
      <button
        style={{
          display: "none",
          background: "none",
          border: "none",
          fontSize: "1.5rem",
          cursor: "pointer"
        }}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div style={{
          position: "absolute",
          top: "4rem",
          left: 0,
          width: "100%",
          backgroundColor: "white",
          boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "1rem",
          gap: "1rem"
        }}>
          <Link to="/dashboard" onClick={() => setMenuOpen(false)}>
            Dashboard
          </Link>

          <Link to="/weather" onClick={() => setMenuOpen(false)}>
            Weather
          </Link>

          <Link to="/profile" onClick={() => setMenuOpen(false)}>
            Profile
          </Link>

          <LanguageToggle />

          {user && (
            <button
              onClick={handleLogout}
              style={{
                backgroundColor: "#ef4444",
                color: "white",
                padding: "0.5rem 1rem",
                borderRadius: "0.5rem",
                border: "none",
                cursor: "pointer"
              }}
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;


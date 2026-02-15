import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuth from "../context/hooks/useAuth";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // 👉 Replace this with real API call
      if (formData.email && formData.password) {
        const mockUser = {
          name: "Farmer",
          email: formData.email,
          role: "farmer",
        };

        login(mockUser);

        navigate("/dashboard");
      } else {
        throw new Error("Invalid credentials");
      }
    } catch (err) {
      setError("Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#f0fdf4",
      padding: "1rem"
    }}>
      <div style={{
        backgroundColor: "white",
        padding: "2rem",
        borderRadius: "1rem",
        boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
        width: "100%",
        maxWidth: "28rem"
      }}>
        <h2 style={{
          fontSize: "1.5rem",
          fontWeight: "bold",
          textAlign: "center",
          color: "#16a34a",
          marginBottom: "1.5rem"
        }}>
          🌾 Farmer Login
        </h2>

        {error && (
          <div style={{
            backgroundColor: "#fee2e2",
            color: "#dc2626",
            padding: "0.5rem",
            borderRadius: "0.25rem",
            marginBottom: "1rem",
            fontSize: "0.875rem"
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem"
        }}>
          <div>
            <label style={{
              display: "block",
              fontSize: "0.875rem",
              color: "#4b5563",
              marginBottom: "0.25rem"
            }}>
              Email
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              style={{
                width: "100%",
                border: "1px solid #d1d5db",
                borderRadius: "0.5rem",
                padding: "0.5rem 1rem",
                fontSize: "1rem",
                boxSizing: "border-box",
                outline: "none"
              }}
              placeholder="farmer@example.com"
            />
          </div>

          <div>
            <label style={{
              display: "block",
              fontSize: "0.875rem",
              color: "#4b5563",
              marginBottom: "0.25rem"
            }}>
              Password
            </label>
            <input
              type="password"
              name="password"
              required
              value={formData.password}
              onChange={handleChange}
              style={{
                width: "100%",
                border: "1px solid #d1d5db",
                borderRadius: "0.5rem",
                padding: "0.5rem 1rem",
                fontSize: "1rem",
                boxSizing: "border-box",
                outline: "none"
              }}
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              backgroundColor: "#22c55e",
              color: "white",
              padding: "0.5rem",
              borderRadius: "0.5rem",
              border: "none",
              cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.5 : 1,
              fontSize: "1rem",
              fontWeight: "500"
            }}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p style={{
          fontSize: "0.875rem",
          textAlign: "center",
          marginTop: "1rem",
          color: "#4b5563"
        }}>
          Don't have an account?{" "}
          <Link
            to="/register"
            style={{
              color: "#16a34a",
              fontWeight: "500",
              textDecoration: "none"
            }}
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;

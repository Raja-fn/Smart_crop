import React from "react";
import { Link } from "react-router-dom";
import useAuth from "../../context/hooks/useAuth";
import { useLanguage } from "../../context/LanguageContext";
import en from "../../translations/en.json";
import hi from "../../translations/hi.json";
import { capitalize } from "../../utils/helpers";

const Dashboard = () => {
  const { user } = useAuth();
  const { language } = useLanguage();

  const t = language === "hi" ? hi : en;

  const quickActions = [
    {
      title: t.dashboard.cropRecommendation,
      path: "/crop",
      icon: "🌾"
    },
    {
      title: t.dashboard.diseaseDetection,
      path: "/disease",
      icon: "🦠"
    },
    {
      title: t.dashboard.weatherInsights,
      path: "/weather",
      icon: "🌦"
    },
    {
      title: t.dashboard.smartIrrigation,
      path: "/irrigation",
      icon: "💧"
    }
  ];

  return (
    <div className="min-h-screen bg-green-50 p-6">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-green-700">
          {t.dashboard.welcome},{" "}
          {capitalize(user?.name || "Farmer")} 👋
        </h1>
        <p className="text-gray-600 mt-1">
          Manage your crops smarter with AI-powered insights.
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickActions.map((action, index) => (
          <Link
            key={index}
            to={action.path}
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition flex flex-col items-center text-center"
          >
            <div className="text-4xl">{action.icon}</div>
            <h3 className="mt-4 font-semibold text-green-600">
              {action.title}
            </h3>
          </Link>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="mt-10 bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          📊 Recent Activity
        </h2>

        <div className="space-y-3">
          <div className="flex justify-between border-b pb-2">
            <span>Rice Crop Recommendation</span>
            <span className="text-sm text-gray-500">12 Feb 2026</span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span>Wheat Disease Detection</span>
            <span className="text-sm text-gray-500">10 Feb 2026</span>
          </div>

          <div className="flex justify-between">
            <span>Weather Forecast Checked</span>
            <span className="text-sm text-gray-500">8 Feb 2026</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

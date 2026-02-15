import React from "react";
import useAuth from "../../../context/hooks/useAuth";
import { useLanguage } from "../../../context/LanguageContext";
import en from "../../../translations/en.json";
import hi from "../../../translations/hi.json";
import { capitalize } from "../../../utils/helpers";

const AdminDashboard = () => {
  const { user } = useAuth();
  const { language } = useLanguage();

  const t = language === "hi" ? hi : en;

  // Mock stats (replace with API later)
  const stats = [
    { title: "Total Farmers", value: 128 },
    { title: "Total Predictions", value: 542 },
    { title: "Disease Reports", value: 87 },
    { title: "Active Regions", value: 14 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-green-600">
          {t.admin.adminPanel}
        </h1>
        <p className="text-gray-600 mt-1">
          Welcome, {capitalize(user?.name || "Admin")}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition"
          >
            <h3 className="text-gray-500 text-sm">{item.title}</h3>
            <p className="text-2xl font-bold text-green-600 mt-2">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Reports Section */}
      <div className="mt-10 bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          {t.admin.viewReports}
        </h2>

        <div className="space-y-3">
          <div className="flex justify-between border-b pb-2">
            <span>Rice Disease Report</span>
            <span className="text-sm text-gray-500">12 Feb 2026</span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span>Wheat Crop Prediction</span>
            <span className="text-sm text-gray-500">10 Feb 2026</span>
          </div>

          <div className="flex justify-between">
            <span>Soil Analysis Report</span>
            <span className="text-sm text-gray-500">8 Feb 2026</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

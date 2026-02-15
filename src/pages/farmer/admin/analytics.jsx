import React from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const Analytics = () => {
  // Mock Data (Replace with API later)
  const predictionData = [
    { month: "Jan", predictions: 120 },
    { month: "Feb", predictions: 200 },
    { month: "Mar", predictions: 150 },
    { month: "Apr", predictions: 280 },
    { month: "May", predictions: 350 },
  ];

  const farmerGrowth = [
    { month: "Jan", farmers: 50 },
    { month: "Feb", farmers: 75 },
    { month: "Mar", farmers: 120 },
    { month: "Apr", farmers: 180 },
    { month: "May", farmers: 250 },
  ];

  const diseaseData = [
    { name: "Rice Blast", value: 40 },
    { name: "Leaf Spot", value: 25 },
    { name: "Rust", value: 20 },
    { name: "Others", value: 15 },
  ];

  const COLORS = ["#16a34a", "#22c55e", "#4ade80", "#86efac"];

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-10">
      <h1 className="text-2xl font-bold text-green-600">
        📊 Analytics Dashboard
      </h1>

      {/* Prediction Trends */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-lg font-semibold mb-4">
          Monthly Crop Predictions
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={predictionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="predictions"
              stroke="#16a34a"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Farmer Growth */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-lg font-semibold mb-4">
          Farmer Registration Growth
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={farmerGrowth}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="farmers" fill="#22c55e" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Disease Distribution */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-lg font-semibold mb-4">
          Disease Report Distribution
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={diseaseData}
              dataKey="value"
              nameKey="name"
              outerRadius={100}
              label
            >
              {diseaseData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Analytics;

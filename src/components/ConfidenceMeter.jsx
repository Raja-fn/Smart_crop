import React from "react";

const ConfidenceMeter = ({ value = 0 }) => {
  const percentage = Math.min(Math.max(value, 0), 100);

  const getColor = () => {
    if (percentage >= 80) return "bg-green-500";
    if (percentage >= 50) return "bg-yellow-500";
    return "bg-red-500";
  };

  const getLabel = () => {
    if (percentage >= 80) return "High Confidence";
    if (percentage >= 50) return "Moderate Confidence";
    return "Low Confidence";
  };

  return (
    <div className="w-full max-w-md mx-auto mt-6">
      <div className="flex justify-between mb-2 text-sm font-medium text-gray-700">
        <span>AI Prediction Confidence</span>
        <span>{percentage}%</span>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden shadow-inner">
        <div
          className={`h-4 rounded-full transition-all duration-500 ease-in-out ${getColor()}`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>

      <p className="mt-2 text-sm text-gray-600">{getLabel()}</p>
    </div>
  );
};

export default ConfidenceMeter;


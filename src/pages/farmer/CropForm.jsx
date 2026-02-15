import React, { useState } from "react";
import ConfidenceMeter from "../../components/ConfidenceMeter";
import useFetch from "../../context/hooks/useFetch";

const CropForm = () => {
  const [formData, setFormData] = useState({
    nitrogen: "",
    phosphorus: "",
    potassium: "",
    temperature: "",
    humidity: "",
    rainfall: "",
    soilType: ""
  });

  const [submittedData, setSubmittedData] = useState(null);

  const { data, loading, error, refetch } = useFetch(
    "/api/crop/predict",
    {
      method: "POST",
      body: submittedData,
      autoFetch: false
    }
  );

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData(formData);
    refetch();
  };

  return (
    <div className="min-h-screen bg-green-50 p-6 flex justify-center">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-2xl">
        <h2 className="text-2xl font-bold text-green-600 mb-6">
          🌾 Crop Recommendation
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="number"
            name="nitrogen"
            placeholder="Nitrogen"
            value={formData.nitrogen}
            onChange={handleChange}
            required
            className="input-style"
          />

          <input
            type="number"
            name="phosphorus"
            placeholder="Phosphorus"
            value={formData.phosphorus}
            onChange={handleChange}
            required
            className="input-style"
          />

          <input
            type="number"
            name="potassium"
            placeholder="Potassium"
            value={formData.potassium}
            onChange={handleChange}
            required
            className="input-style"
          />

          <input
            type="number"
            name="temperature"
            placeholder="Temperature (°C)"
            value={formData.temperature}
            onChange={handleChange}
            required
            className="input-style"
          />

          <input
            type="number"
            name="humidity"
            placeholder="Humidity (%)"
            value={formData.humidity}
            onChange={handleChange}
            required
            className="input-style"
          />

          <input
            type="number"
            name="rainfall"
            placeholder="Rainfall (mm)"
            value={formData.rainfall}
            onChange={handleChange}
            required
            className="input-style"
          />

          <input
            type="text"
            name="soilType"
            placeholder="Soil Type"
            value={formData.soilType}
            onChange={handleChange}
            required
            className="input-style sm:col-span-2"
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition sm:col-span-2"
          >
            {loading ? "Predicting..." : "Get Recommendation"}
          </button>
        </form>

        {/* Error */}
        {error && (
          <div className="bg-red-100 text-red-600 p-3 rounded mt-4">
            {error}
          </div>
        )}

        {/* Result */}
        {data && (
          <div className="mt-6 bg-green-100 p-4 rounded-xl">
            <h3 className="text-lg font-semibold text-green-700">
              Recommended Crop:
            </h3>
            <p className="text-xl font-bold mt-1">
              {data.crop || "Rice"}
            </p>

            <ConfidenceMeter value={data.confidence || 85} />
          </div>
        )}
      </div>
    </div>
  );
};

export default CropForm;

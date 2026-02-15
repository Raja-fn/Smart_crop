import React, { useState } from "react";
import { predictDisease } from "../../api/diseaseApi";
// import { toast } from "react-toastify"; // TODO: install react-toastify
import ConfidenceMeter from "../../components/ConfidenceMeter";

const DiseaseUpload = () => {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setResult(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) {
      alert("Please upload an image");
      return;
    }

    try {
      setLoading(true);

      const response = await predictDisease(image);

      setResult(response);
      alert("Disease detected successfully!");
    } catch (error) {
      alert("Detection failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-green-50 p-6">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-6">
        <h2 className="text-2xl font-bold text-green-700 mb-4 text-center">
          🌿 Crop Disease Detection
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full border p-2 rounded"
          />

          {preview && (
            <div className="flex justify-center">
              <img
                src={preview}
                alt="Preview"
                className="w-64 h-64 object-cover rounded-lg shadow"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded transition duration-300"
          >
            {loading ? "Detecting..." : "Detect Disease"}
          </button>
        </form>

        {/* Result Section */}
        {result && (
          <div className="mt-6 bg-gray-100 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-green-700">
              Detection Result:
            </h3>

            <p className="mt-2">
              <strong>Disease:</strong> {result.disease}
            </p>

            <p>
              <strong>Remedy:</strong> {result.remedy}
            </p>

            <div className="mt-3">
              <ConfidenceMeter value={result.confidence} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiseaseUpload;

import React, { useState } from "react";
import axios from "axios";

const TargetForm = () => {
  const [form, setForm] = useState({
    equipment: "none",
    primary_movement: "squat",
    experience_level: "beginner",
    injury_history: "",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const res = await axios.post("http://localhost:5000/api/target", form);
      setResult(res.data);
    } catch (err) {
      console.error("Error:", err);
      alert("Something went wrong. Please try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white px-4 py-8">
      <div className="w-full max-w-md bg-gray-800/70 rounded-2xl shadow-lg p-8 border border-gray-700">
        <h2 className="text-2xl font-bold text-center mb-6 text-blue-400 uppercase tracking-wide">
          🏋️‍♀️ Target Muscle Predictor
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1">
              Equipment
            </label>
            <select
              name="equipment"
              value={form.equipment}
              onChange={handleChange}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
            >
              <option value="none">None</option>
              <option value="dumbbells">Dumbbells</option>
              <option value="barbell">Barbell</option>
              <option value="machine">Machine</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Primary Movement
            </label>
            <select
              name="primary_movement"
              value={form.primary_movement}
              onChange={handleChange}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
            >
              <option value="squat">Squat</option>
              <option value="push">Push</option>
              <option value="pull">Pull</option>
              <option value="hinge">Hinge</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Experience Level
            </label>
            <select
              name="experience_level"
              value={form.experience_level}
              onChange={handleChange}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Injury History
            </label>
            <input
              name="injury_history"
              value={form.injury_history}
              onChange={handleChange}
              placeholder="e.g., shoulder pain"
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2.5 font-semibold rounded-lg transition-all duration-200 ${
              loading
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 shadow-md"
            }`}
          >
            {loading ? "Analyzing..." : "Generate Muscles"}
          </button>
        </form>

        {result && (
          <div className="mt-8 p-4 rounded-lg bg-gray-700/60 border border-gray-600">
            <h4 className="text-lg font-semibold text-blue-400 mb-2">
              🎯 Target Muscles
            </h4>
            <ul className="list-disc list-inside space-y-1 text-gray-200">
              {result.muscles.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
            <p className="mt-2 text-sm text-gray-400">
              Confidence:{" "}
              <span className="text-green-400 font-semibold">
                {(result.confidence * 100).toFixed(2)}%
              </span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TargetForm;


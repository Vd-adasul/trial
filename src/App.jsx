import React, { useState } from "react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || "http://localhost:3000";

export default function App() {
  const [size, setSize] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);
    setLoading(true);
    try {
      const res = await fetch(`${BACKEND_URL}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ size })
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || JSON.stringify(json));
      } else {
        setResult(json.prediction);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 bg-gray-100">
      <form onSubmit={submit} className="space-x-2">
        <input
          className="bg-gray-200 p-2"
          type="number"
          value={size}
          onChange={(e) => setSize(e.target.value)}
          placeholder="Enter home size (x)"
        />
        <button className="bg-blue-500 text-white px-3 py-2" type="submit">
          {loading ? "Predicting..." : "Submit"}
        </button>
      </form>

      {error && <div className="mt-4 text-red-600">Error: {error}</div>}

      {result !== null && (
        <div className="mt-4 text-green-700">
          Predicted price: <strong>{result}</strong>
        </div>
      )}
    </div>
  );
}

// Coolvd@1234
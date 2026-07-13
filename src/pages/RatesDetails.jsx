import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import CustomLineChart from "../component/LineChart";
import { currencyToCountry } from "../utils/currencyToCountry";

function RatesDetails() {
  const { id } = useParams(); 
  const navigate = useNavigate();

  const [historicalData, setHistoricalData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      setLoading(true);
      setError(null);

      try {
        const now = new Date();
        // Try shrinking this to -1 or -2 if your API rejects 5-year requests
        const historicalWindow = new Date(
          now.setFullYear(now.getFullYear() - 1),
        )
          .toISOString()
          .split("T")[0];
        const today = new Date().toISOString().split("T")[0];

        const response = await fetch(
          `https://api.frankfurter.dev/v2/rates?from=${historicalWindow}&to=${today}&group=month&quotes=${id}`,
        );

        if (!response.ok)
          throw new Error("Failed to connect to exchange rate service.");
        const result = await response.json();

        if (!Array.isArray(result) || result.length === 0) {
          throw new Error(
            `No historical time-series data found for currency code "${id}".`,
          );
        }

        const formattedData = result.map((item) => ({
          date: item.date,
          rate: parseFloat(item.rate) || 0,
        }));

        setHistoricalData(formattedData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchHistory();
    }
  }, [id]);
  // --- RENDERING STATUS GUARDS ---
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen h-64 bg-slate-950">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500"></div>
        <p className="ml-3 text-slate-400 font-medium">
          Loading 1-year history...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 mb-4 text-sm text-red-400 bg-red-950/40 border border-red-900 rounded-xl max-w-md mx-auto text-center">
        <button
          onClick={() => navigate("/")}
          className="text-blue-400 underline block mb-2"
        >
          ← Back
        </button>
        <span className="font-semibold">Error:</span> {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-12">
      <div className="max-w-3xl mx-auto">
        <button
          onClick={() => navigate("/")}
          className="mb-4 text-sm text-slate-400 hover:text-slate-200 transition"
        >
          ← Back to Dashboard
        </button>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">

          <h2 className="text-xl font-bold text-slate-200 mb-1">
            {currencyToCountry[id] || "Unknown Country"} ({id})
          </h2>

          <p className="text-sm text-slate-500 mb-6">
            1-Year Exchange Rate Performance against EUR
          </p>

          {/* 📈 Pass the historical data array straight to your chart component */}
          <CustomLineChart data={historicalData} />
        </div>
      </div>
    </div>
  );
}

export default RatesDetails;

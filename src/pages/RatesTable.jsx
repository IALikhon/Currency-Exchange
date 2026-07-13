import { useEffect, useState } from "react";
import { useData } from "../dataProvidor/DataProvidor";
import { currencyToCountry, currencyToFlag } from "../utils/currencyToCountry";
import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const RatesTable = () => {
  const { rates, loading, error } = useData();
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [debounce, setDebounce] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounce(query);
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  // 1. SAFE FILTERING: Uses ?. so it NEVER crashes even if rates is null
  const filtered =
    rates?.filter((rate) => {
      const countryName = currencyToCountry[rate.quote]?.toLowerCase() || "";
      const currncyCode = rate.quote?.toLowerCase() || "";
      const searchTerm = debounce.toLowerCase();

      return (
        countryName.includes(searchTerm) || currncyCode.includes(searchTerm)
      );
    }) || []; // Defaults to an empty array if rates is null

  // 2. STATUS GUARDS
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 bg-slate-950">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500"></div>
        <p className="ml-3 text-slate-400 font-medium">
          Loading exchange rates...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 mb-4 text-sm text-red-400 bg-red-950/40 border border-red-900 rounded-xl max-w-md mx-auto text-center">
        <span className="font-semibold">Error:</span> {error}
      </div>
    );
  }

  if (!rates) return null;

  return (
    <div className="w-full min-h-screen bg-slate-950 text-slate-100 p-6 md:p-12">
      <div className="max-w-5xl mx-auto">
        {/* Search Bar */}
        <div className="mb-6 sticky top-4 z-20 mx-2">
          <input
            type="text"
            placeholder="Search by Country or Currency..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-2xl p-3 pl-5 bg-slate-900/10 border border-slate-800 shadow-lg backdrop-blur-3xl text-slate-100 relative focus:outline-none focus:border-blue-500 transition"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute top-3 right-3 "
            >
              <X />
            </button>
          )}
        </div>

        {/* Dashboard Card Wrapper */}

        <div className="overflow-hidden bg-slate-900 border border-slate-800/80 rounded-2xl shadow-2xl">
          <div className="overflow-x-auto">
            {filtered.length === 0 ? (
              <div className="p-8 text-center text-slate-500">
                No results found.
              </div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-800/40 border-b border-slate-800 text-slate-400 text-xs font-semibold uppercase tracking-wider">
                    <th className="py-4 px-6">Date</th>
                    <th className="py-4 px-6">Country</th>
                    <th className="py-4 px-6">Currency</th>
                    <th className="py-4 px-6 text-right">&euro;Rates</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300 cursor-pointer">
                  {filtered.map((item, index) => (
                    <tr
                      key={index}
                      onClick={() => navigate(`/${item.quote}`)}
                      className="hover:bg-slate-800/20 transition-colors duration-150 ease-in-out"
                    >
                      <td className="py-4 px-6 text-sm whitespace-nowrap text-slate-500">
                        {item.date}
                      </td>

                      <td className="py-4 px-6 font-medium text-slate-200">
                        <div className="flex items-center gap-3">
                          <span
                            className="text-xl leading-none"
                            role="img"
                            aria-label="flag"
                          >
                            {currencyToFlag[item.quote]}
                          </span>
                          <span>
                            {currencyToCountry[item.quote] ?? "Unknown"}
                          </span>
                        </div>
                      </td>

                      <td className="py-4 px-6">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
                          {item.quote}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right font-mono font-semibold text-emerald-400 text-base">
                        &euro;{parseFloat(item.rate).toFixed(4)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RatesTable;

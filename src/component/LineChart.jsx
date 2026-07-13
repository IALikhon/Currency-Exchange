import {
  AreaChart as RechartsLine,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

// 1. Rename to CustomLineChart to stop library naming collisions
// 2. Destructure 'data' cleanly to match the parent component's prop
const CustomLineChart = ({ data }) => {
  // Safety Check: If there's no data, don't break the UI
  if (!data)
    return (
      <div className="text-slate-500 text-center py-4">
        No chart data available
      </div>
    );

  // Recharts absolutely requires an array. If 'data' is a single object,
  // we temporarily put it inside an array bracket so it can map safely.
  const chartData = Array.isArray(data) ? data : [data];

  return (
    // ResponsiveContainer requires an explicit height to display correctly inside flex/grid layouts
    <div className="w-full h-64 mt-6">
      <ResponsiveContainer width="100%" height="100%">
        {/* Pass the array directly to the Recharts parent core wrapper */}
        <RechartsLine data={chartData}>
          {/* Added helpful utility components for axes and hover values */}
          <XAxis dataKey="date" stroke="#64748b" fontSize={12} />
          <YAxis
            dataKey="rate"
            stroke="#64748b"
            fontSize={12}
            domain={["auto", "auto"]}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#0f172a",
              borderColor: "#334155",
              borderRadius: "8px",
            }}
          />

          {/* dataKey must point precisely to the numeric property value string key ("rate") */}
          <Area
            type="monotone"
            dataKey="rate"
            stroke="#10b981"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
          />
        </RechartsLine>
      </ResponsiveContainer>
    </div>
  );
};

export default CustomLineChart;

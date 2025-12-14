import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface ChartPoint {
  recorded_at: string;
  temperature: number;
}

const ChartCard = ({ data }: { data: ChartPoint[] }) => (
  <div
    style={{
      backgroundColor: "#ffffff",
      borderRadius: 12,
      padding: "16px 20px",
      height: 320,
      display: "flex",
      flexDirection: "column",
      boxShadow:
        "0 1px 2px rgba(0,0,0,0.05), 0 8px 24px rgba(15,23,42,0.08)",
      border: "1px solid #e5e7eb",
    }}
  >
    {/* Header */}
    <div
      style={{
        marginBottom: 12,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <h3
        style={{
          margin: 0,
          fontSize: 16,
          fontWeight: 600,
          color: "#0f172a",
          letterSpacing: "-0.01em",
        }}
      >
        Last Measurements
      </h3>
    </div>

    {/* Chart */}
    <div style={{ flex: 1 }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis
            dataKey="recorded_at"
            hide
          />
          <YAxis
            domain={[0, "auto"]}
            tick={{ fill: "#64748b", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#ffffff",
              borderRadius: 8,
              border: "1px solid #e5e7eb",
              fontSize: 12,
            }}
            labelStyle={{ color: "#0f172a", fontWeight: 500 }}
          />
          <Line
            type="monotone"
            dataKey="temperature"
            stroke="#2563eb"
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </div>
);


export default ChartCard;


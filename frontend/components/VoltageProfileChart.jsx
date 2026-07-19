import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

export default function VoltageProfileChart({ buses }) {
  const data = buses.map((b) => ({
    bus: `Bus ${b.index}`,
    voltage: Number(b.vm_pu?.toFixed(4)),
  }));

  return (
    <div className="card">
      <p className="card-title">Voltage Profile (p.u.)</p>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#eef0f3" />
          <XAxis dataKey="bus" tick={{ fontSize: 12, fill: "#9aa0ab" }} />
          <YAxis domain={[0.9, 1.1]} tick={{ fontSize: 12, fill: "#9aa0ab" }} />
          <Tooltip />
          <ReferenceLine y={1.05} stroke="#c81e1e" strokeDasharray="4 4" />
          <ReferenceLine y={0.95} stroke="#c81e1e" strokeDasharray="4 4" />
          <Line
            type="monotone"
            dataKey="voltage"
            stroke="#14b8a6"
            strokeWidth={2.5}
            dot={{ r: 4, fill: "#14b8a6" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

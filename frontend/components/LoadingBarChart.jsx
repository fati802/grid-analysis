import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

function colorFor(percent) {
  if (percent >= 90) return "#c81e1e";
  if (percent >= 70) return "#9a6700";
  return "#14b8a6";
}

export default function LoadingBarChart({ lines }) {
  const data = lines.map((l) => ({
    line: `Line ${l.index}`,
    loading: Number((l.loading_percent ?? 0).toFixed(1)),
  }));

  return (
    <div className="card">
      <p className="card-title">Line Loading (%)</p>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#eef0f3" />
          <XAxis dataKey="line" tick={{ fontSize: 12, fill: "#9aa0ab" }} />
          <YAxis tick={{ fontSize: 12, fill: "#9aa0ab" }} />
          <Tooltip />
          <Bar dataKey="loading" radius={[6, 6, 0, 0]}>
            {data.map((entry, idx) => (
              <Cell key={idx} fill={colorFor(entry.loading)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

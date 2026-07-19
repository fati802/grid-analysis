function loadingPill(percent) {
  if (percent == null) return null;
  let cls = "pill-accent";
  if (percent >= 90) cls = "pill-danger";
  else if (percent >= 70) cls = "pill-warn";
  return <span className={`pill ${cls}`}>{percent.toFixed(1)}%</span>;
}

export default function ResultsTable({ buses, lines }) {
  return (
    <div style={{ display: "grid", gap: 20 }}>
      <div className="card">
        <p className="card-title">Bus Voltages</p>
        <table>
          <thead>
            <tr>
              <th>Bus</th>
              <th>Voltage (p.u.)</th>
              <th>Angle (deg)</th>
              <th>P (MW)</th>
              <th>Q (MVAr)</th>
            </tr>
          </thead>
          <tbody>
            {buses.map((b) => (
              <tr key={b.index}>
                <td>Bus {b.index}</td>
                <td>{b.vm_pu?.toFixed(4)}</td>
                <td>{b.va_degree?.toFixed(2)}</td>
                <td>{b.p_mw?.toFixed(3)}</td>
                <td>{b.q_mvar?.toFixed(3)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <p className="card-title">Line Loading</p>
        <table>
          <thead>
            <tr>
              <th>Line</th>
              <th>P from (MW)</th>
              <th>Q from (MVAr)</th>
              <th>Loading</th>
            </tr>
          </thead>
          <tbody>
            {lines.map((l) => (
              <tr key={l.index}>
                <td>Line {l.index}</td>
                <td>{l.p_from_mw?.toFixed(3)}</td>
                <td>{l.q_from_mvar?.toFixed(3)}</td>
                <td>{loadingPill(l.loading_percent)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

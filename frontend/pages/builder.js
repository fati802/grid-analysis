import { useState } from "react";
import { runSimulation } from "../lib/api";
import AppShell from "../components/AppShell";
import ResultsTable from "../components/ResultsTable";
import VoltageProfileChart from "../components/VoltageProfileChart";
import LoadingBarChart from "../components/LoadingBarChart";
import NetworkDiagram from "../components/NetworkDiagram";

let idCounter = 1;
function nextId() {
  return `b${idCounter++}`;
}

export default function BuilderPage() {
  const [buses, setBuses] = useState([]);
  const [lines, setLines] = useState([]);
  const [loads, setLoads] = useState([]);
  const [extGridBus, setExtGridBus] = useState("");

  const [busForm, setBusForm] = useState({ name: "", vn_kv: "" });
  const [lineForm, setLineForm] = useState({ from_bus: "", to_bus: "", length_km: "" });
  const [loadForm, setLoadForm] = useState({ bus_id: "", p_kw: "", q_kvar: "" });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  function addBus() {
    if (!busForm.name || !busForm.vn_kv) return;
    const id = nextId();
    const bus = { id, name: busForm.name, vn_kv: parseFloat(busForm.vn_kv) };
    setBuses([...buses, bus]);
    if (!extGridBus) setExtGridBus(id);
    setBusForm({ name: "", vn_kv: "" });
  }

  function addLine() {
    if (!lineForm.from_bus || !lineForm.to_bus || !lineForm.length_km) return;
    setLines([...lines, { ...lineForm, length_km: parseFloat(lineForm.length_km) }]);
    setLineForm({ from_bus: "", to_bus: "", length_km: "" });
  }

  function addLoad() {
    if (!loadForm.bus_id || !loadForm.p_kw) return;
    setLoads([
      ...loads,
      { bus_id: loadForm.bus_id, p_kw: parseFloat(loadForm.p_kw), q_kvar: parseFloat(loadForm.q_kvar || 0) },
    ]);
    setLoadForm({ bus_id: "", p_kw: "", q_kvar: "" });
  }

  function removeBus(id) {
    setBuses(buses.filter((b) => b.id !== id));
    setLines(lines.filter((l) => l.from_bus !== id && l.to_bus !== id));
    setLoads(loads.filter((l) => l.bus_id !== id));
    if (extGridBus === id) setExtGridBus("");
  }

  async function handleRun() {
    if (!extGridBus || buses.length === 0) {
      setError("Add at least one bus and set an external grid connection.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const config = {
        buses,
        ext_grid: { bus_id: extGridBus },
        lines,
        loads,
        transformers: [],
        sgens: [],
      };
      const res = await runSimulation(config);
      setResult(res);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppShell>
      <div className="page">
        <div className="page-header">
          <h1 className="page-title">Custom Network Builder</h1>
          <p className="page-subtitle">Add buses, lines and loads, then run power flow on your own network.</p>
        </div>

        <div className="section">
          <div className="card" style={{ marginBottom: 16 }}>
            <p className="card-title">Add Bus</p>
            <div className="form-row">
              <div className="form-field">
                <label>Name</label>
                <input value={busForm.name} onChange={(e) => setBusForm({ ...busForm, name: e.target.value })} placeholder="Bus A" />
              </div>
              <div className="form-field">
                <label>Voltage (kV)</label>
                <input value={busForm.vn_kv} onChange={(e) => setBusForm({ ...busForm, vn_kv: e.target.value })} placeholder="20" type="number" />
              </div>
            </div>
            <button className="btn-secondary" onClick={addBus}>+ Add Bus</button>

            {buses.length > 0 && (
              <div style={{ marginTop: 16 }}>
                {buses.map((b) => (
                  <div className="entry-row" key={b.id}>
                    <span>
                      {b.name} — {b.vn_kv} kV {extGridBus === b.id && "(ext. grid)"}
                    </span>
                    <button className="entry-remove" onClick={() => removeBus(b.id)}>Remove</button>
                  </div>
                ))}
              </div>
            )}

            {buses.length > 0 && (
              <div className="form-field" style={{ marginTop: 16, maxWidth: 260 }}>
                <label>External Grid Bus (slack)</label>
                <select value={extGridBus} onChange={(e) => setExtGridBus(e.target.value)}>
                  {buses.map((b) => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="card" style={{ marginBottom: 16 }}>
            <p className="card-title">Add Line</p>
            <div className="form-row">
              <div className="form-field">
                <label>From Bus</label>
                <select value={lineForm.from_bus} onChange={(e) => setLineForm({ ...lineForm, from_bus: e.target.value })}>
                  <option value="">Select</option>
                  {buses.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
              </div>
              <div className="form-field">
                <label>To Bus</label>
                <select value={lineForm.to_bus} onChange={(e) => setLineForm({ ...lineForm, to_bus: e.target.value })}>
                  <option value="">Select</option>
                  {buses.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
              </div>
              <div className="form-field">
                <label>Length (km)</label>
                <input value={lineForm.length_km} onChange={(e) => setLineForm({ ...lineForm, length_km: e.target.value })} placeholder="0.5" type="number" />
              </div>
            </div>
            <button className="btn-secondary" onClick={addLine} disabled={buses.length < 2}>+ Add Line</button>

            {lines.length > 0 && (
              <div style={{ marginTop: 16 }}>
                {lines.map((l, i) => (
                  <div className="entry-row" key={i}>
                    <span>
                      {buses.find((b) => b.id === l.from_bus)?.name} → {buses.find((b) => b.id === l.to_bus)?.name} ({l.length_km} km)
                    </span>
                    <button className="entry-remove" onClick={() => setLines(lines.filter((_, idx) => idx !== i))}>Remove</button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card" style={{ marginBottom: 16 }}>
            <p className="card-title">Add Load</p>
            <div className="form-row">
              <div className="form-field">
                <label>Bus</label>
                <select value={loadForm.bus_id} onChange={(e) => setLoadForm({ ...loadForm, bus_id: e.target.value })}>
                  <option value="">Select</option>
                  {buses.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
              </div>
              <div className="form-field">
                <label>Active Power (kW)</label>
                <input value={loadForm.p_kw} onChange={(e) => setLoadForm({ ...loadForm, p_kw: e.target.value })} placeholder="10" type="number" />
              </div>
              <div className="form-field">
                <label>Reactive Power (kVAr)</label>
                <input value={loadForm.q_kvar} onChange={(e) => setLoadForm({ ...loadForm, q_kvar: e.target.value })} placeholder="2" type="number" />
              </div>
            </div>
            <button className="btn-secondary" onClick={addLoad} disabled={buses.length === 0}>+ Add Load</button>

            {loads.length > 0 && (
              <div style={{ marginTop: 16 }}>
                {loads.map((l, i) => (
                  <div className="entry-row" key={i}>
                    <span>
                      {buses.find((b) => b.id === l.bus_id)?.name}: {l.p_kw} kW, {l.q_kvar} kVAr
                    </span>
                    <button className="entry-remove" onClick={() => setLoads(loads.filter((_, idx) => idx !== i))}>Remove</button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button className="btn-primary" onClick={handleRun} disabled={loading}>
            {loading ? "Running..." : "Run Simulation"}
          </button>
        </div>

        {error && <div className="error-text">{error}</div>}

        {result && !loading && (
          <>
            <div className="section">
              <p className="section-label">Summary</p>
              <div className="grid">
                <div className="card" style={{ gridColumn: "span 4" }}>
                  <p className="card-title">System Losses</p>
                  <p className="big-number">{result.losses_mw.toFixed(4)}</p>
                  <p className="sub-label">MW</p>
                </div>
                <div className="card" style={{ gridColumn: "span 4" }}>
                  <p className="card-title">Buses</p>
                  <p className="big-number">{result.buses.length}</p>
                  <p className="sub-label">nodes</p>
                </div>
                <div className="card" style={{ gridColumn: "span 4" }}>
                  <p className="card-title">Convergence</p>
                  <p style={{ marginTop: 4 }}>
                    <span className={`status-badge ${result.converged ? "status-ok" : "status-bad"}`}>
                      {result.converged ? "Converged" : "Failed"}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            <div className="section">
              <p className="section-label">Network Diagram</p>
              <NetworkDiagram buses={result.buses} lines={result.lines} transformers={result.transformers} />
            </div>

            <div className="section">
              <p className="section-label">Charts</p>
              <div className="grid">
                <div style={{ gridColumn: "span 6" }}>
                  <VoltageProfileChart buses={result.buses} />
                </div>
                <div style={{ gridColumn: "span 6" }}>
                  <LoadingBarChart lines={result.lines} />
                </div>
              </div>
            </div>

            <div className="section">
              <p className="section-label">Detailed Results</p>
              <ResultsTable buses={result.buses} lines={result.lines} />
            </div>
          </>
        )}
      </div>
    </AppShell>
  );
}

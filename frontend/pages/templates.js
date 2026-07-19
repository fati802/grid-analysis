import { useEffect, useState } from "react";
import { fetchTemplateList, fetchTemplateResult } from "../lib/api";
import AppShell from "../components/AppShell";
import ResultsTable from "../components/ResultsTable";
import VoltageProfileChart from "../components/VoltageProfileChart";
import LoadingBarChart from "../components/LoadingBarChart";
import NetworkDiagram from "../components/NetworkDiagram";

export default function TemplatesPage() {
  const [templates, setTemplates] = useState([]);
  const [selected, setSelected] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTemplateList()
      .then((list) => {
        setTemplates(list);
        if (list.length > 0) handleSelect(list[0]);
      })
      .catch((e) => setError(e.message));
  }, []);

  function handleSelect(name) {
    setSelected(name);
    setLoading(true);
    setError(null);
    fetchTemplateResult(name)
      .then(setResult)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }

  return (
    <AppShell>
      <div className="page">
        <div className="page-header">
          <h1 className="page-title">Preset Networks</h1>
          <p className="page-subtitle">Load a ready-made network and run power flow instantly.</p>
        </div>

        <div className="template-list">
          {templates.map((t) => (
            <button
              key={t}
              className={`template-btn ${selected === t ? "active" : ""}`}
              onClick={() => handleSelect(t)}
            >
              {t}
            </button>
          ))}
        </div>

        {error && <div className="error-text">{error}</div>}
        {loading && <div className="loading-text">Running power flow...</div>}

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

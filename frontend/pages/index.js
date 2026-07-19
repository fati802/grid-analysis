import Link from "next/link";
import AppShell from "../components/AppShell";

export default function Home() {
  return (
    <AppShell>
      <div className="page">
        <div className="page-header">
          <h1 className="page-title">ETAP-style power flow analysis</h1>
          <p className="page-subtitle">Free & open-source, delivered as a live web dashboard.</p>
        </div>

        <div className="grid">
          <div className="card" style={{ gridColumn: "span 6" }}>
            <p className="card-title">Preset Networks</p>
            <p style={{ marginBottom: 20, color: "#6b7280", fontSize: 14 }}>
              Load a ready-made network and run power flow instantly.
            </p>
            <Link href="/templates" className="template-btn active" style={{ textDecoration: "none", display: "inline-block" }}>
              Browse Templates
            </Link>
          </div>
          <div className="card" style={{ gridColumn: "span 6" }}>
            <p className="card-title">Custom Network Builder</p>
            <p style={{ marginBottom: 20, color: "#6b7280", fontSize: 14 }}>
              Build your own network from buses, lines, loads and transformers.
            </p>
            <Link href="/builder" className="template-btn" style={{ textDecoration: "none", display: "inline-block" }}>
              Open Builder
            </Link>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

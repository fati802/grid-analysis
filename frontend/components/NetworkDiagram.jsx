import ReactFlow, { Background, Controls, MarkerType } from "reactflow";

function edgeColor(percent) {
  if (percent >= 90) return "#c81e1e";
  if (percent >= 70) return "#9a6700";
  return "#14b8a6";
}

function busLabel(b) {
  const outOfRange = b.vm_pu < 0.95 || b.vm_pu > 1.05;
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontWeight: 600, fontSize: 11 }}>{b.name || `Bus ${b.index}`}</div>
      <div style={{ fontSize: 10, color: outOfRange ? "#c81e1e" : "#6b7280" }}>
        {b.vm_pu?.toFixed(3)} p.u.
      </div>
    </div>
  );
}

function layoutBuses(buses) {
  const n = buses.length;
  if (n === 0) return [];
  const radius = Math.max(120, n * 26);
  const cx = radius + 60;
  const cy = radius + 60;

  return buses.map((b, i) => {
    const angle = (2 * Math.PI * i) / n - Math.PI / 2;
    const outOfRange = b.vm_pu < 0.95 || b.vm_pu > 1.05;
    return {
      id: String(b.index),
      position: { x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle) },
      data: { label: busLabel(b) },
      style: {
        background: outOfRange ? "#fdeceb" : "#e6f7f4",
        border: `2px solid ${outOfRange ? "#c81e1e" : "#14b8a6"}`,
        borderRadius: 12,
        padding: 8,
        width: 92,
      },
    };
  });
}

export default function NetworkDiagram({ buses, lines, transformers = [] }) {
  const nodes = layoutBuses(buses);

  const lineEdges = lines
    .filter((l) => l.from_bus != null && l.to_bus != null)
    .map((l) => {
      const color = edgeColor(l.loading_percent ?? 0);
      return {
        id: `line-${l.index}`,
        source: String(l.from_bus),
        target: String(l.to_bus),
        label: `${(l.loading_percent ?? 0).toFixed(0)}%`,
        labelStyle: { fontSize: 10, fill: "#6b7280" },
        style: { stroke: color, strokeWidth: 2.5 },
        markerEnd: { type: MarkerType.ArrowClosed, color },
      };
    });

  const trafoEdges = transformers
    .filter((t) => t.hv_bus != null && t.lv_bus != null)
    .map((t) => {
      const color = edgeColor(t.loading_percent ?? 0);
      return {
        id: `trafo-${t.index}`,
        source: String(t.hv_bus),
        target: String(t.lv_bus),
        label: `${(t.loading_percent ?? 0).toFixed(0)}%`,
        labelStyle: { fontSize: 10, fill: "#6b7280" },
        style: { stroke: color, strokeWidth: 2.5, strokeDasharray: "6 4" },
        markerEnd: { type: MarkerType.ArrowClosed, color },
      };
    });

  const edges = [...lineEdges, ...trafoEdges];

  if (nodes.length === 0) {
    return (
      <div className="card">
        <p className="card-title">Network Diagram</p>
        <p style={{ color: "#9aa0ab", fontSize: 14 }}>No buses to display.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <p className="card-title">Network Diagram</p>
      <div style={{ width: "100%", height: 360 }}>
        <ReactFlow nodes={nodes} edges={edges} fitView proOptions={{ hideAttribution: true }}>
          <Background gap={16} color="#eef0f3" />
          <Controls showInteractive={false} />
        </ReactFlow>
      </div>
    </div>
  );
}

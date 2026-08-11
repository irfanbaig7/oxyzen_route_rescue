import { getNode } from "../utils/dijkstra.js";
import "../styles/map.css";

export default function NetworkMap({
  nodes,
  pipes,
  meltedPipes,
  meltingPipe,
  isRoutePipe,
  activeRoute,
  supplied,
  meltedCount,
  integrityPct,
}) {
  return (
    <>
      <div className="map-header">
        <span>
          <i></i>
          LIVE PIPE NETWORK
        </span>
        <small>
          {meltedCount} MELTED · {integrityPct}% INTACT
        </small>
      </div>

      <div className="scroll-hint">← swipe to see full network →</div>

      <div className="map-scroll">
        <div className="map">
          <div className="grid"></div>

          <svg className="network">
            {pipes.map((pipe, index) => {
              if (meltedPipes.includes(index)) return null;

              const start = getNode(pipe.from);
              const end = getNode(pipe.to);
              const midX = (start.x + end.x) / 2;
              const midY = (start.y + end.y) / 2;
              const route = isRoutePipe(pipe);

              return (
                <g key={index}>
                  <line
                    x1={`${start.x}%`}
                    y1={`${start.y}%`}
                    x2={`${end.x}%`}
                    y2={`${end.y}%`}
                    className={route ? "pipe route" : "pipe"}
                  />
                  <text x={`${midX}%`} y={`${midY - 1.2}%`} className="weight">
                    {pipe.weight}
                  </text>
                </g>
              );
            })}
          </svg>

          {nodes.map((node) => (
            <div
              key={node.id}
              className={`node ${node.type || ""} ${
                activeRoute.includes(node.id) ? "route-node" : ""
              }`}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            >
              {node.label}
            </div>
          ))}

          {meltingPipe !== null && (
            <div className="fire-alert">🔥 PIPE MELTING</div>
          )}
          {supplied && <div className="route-alert">✓ O₂ SUPPLY ROUTE ACTIVE</div>}
        </div>
      </div>
    </>
  );
}

import "../styles/stats.css";

export default function StatsBar({
  running,
  supplied,
  totalPipes,
  activePipes,
  routeCost,
}) {
  return (
    <section className="stats">
      <div className="stat">
        <span>NETWORK</span>
        <strong className={running ? "green" : supplied ? "cyan" : "red"}>
          {running ? "UNDER FIRE" : supplied ? "O₂ ACTIVE" : "STOPPED"}
        </strong>
      </div>

      <div className="stat">
        <span>TOTAL PIPES</span>
        <strong>{totalPipes}</strong>
      </div>

      <div className="stat">
        <span>ACTIVE PIPES</span>
        <strong>{activePipes}</strong>
      </div>

      <div className="stat">
        <span>DIJKSTRA COST</span>
        <strong className="cyan">{routeCost ?? "--"}</strong>
      </div>
    </section>
  );
}

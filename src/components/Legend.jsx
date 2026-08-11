import "../styles/legend.css";

export default function Legend() {
  return (
    <div className="legend">
      <span>
        <i className="normal"></i>ACTIVE PIPE
      </span>
      <span>
        <i className="route-color"></i>DIJKSTRA ROUTE
      </span>
      <span>
        <i className="fire-color"></i>FIRE DAMAGE
      </span>
      <span>
        <i className="icu-color"></i>ICU
      </span>
    </div>
  );
}

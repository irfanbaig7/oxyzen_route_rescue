import "../styles/integrity.css";

export default function IntegrityBar({ pct }) {
  const color = pct > 60 ? "#61e6a0" : pct > 30 ? "#ffd35e" : "#ff5968";

  return (
    <div className="integrity-track">
      <div
        className="integrity-fill"
        style={{ width: `${pct}%`, background: color }}
      />
    </div>
  );
}

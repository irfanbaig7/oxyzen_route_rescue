import "../styles/controls.css";

export default function Controls({
  supplied,
  paused,
  warning,
  onSupply,
  onTogglePause,
  onReset,
}) {
  return (
    <div className="controls">
      <button className="supply" onClick={onSupply} disabled={supplied}>
        🫁 {supplied ? "O₂ SUPPLY ACTIVE" : "SUPPLY O₂"}
      </button>

      <button
        className="pause"
        onClick={onTogglePause}
        disabled={supplied || warning}
      >
        {paused ? "▶ RESUME FIRE" : "⏸ PAUSE FIRE"}
      </button>

      <button className="reset" onClick={onReset}>
        ↻ RESET
      </button>
    </div>
  );
}

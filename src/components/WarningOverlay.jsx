import "../styles/warning.css";

export default function WarningOverlay({ visible, onReset }) {
  if (!visible) return null;

  return (
    <div className="overlay">
      <div className="warning">
        <div className="warning-icon">!</div>
        <h2>NO OXYGEN ROUTE</h2>
        <p>No available path remains between the oxygen source and ICU.</p>
        <button onClick={onReset}>RESET SIMULATION</button>
      </div>
    </div>
  );
}

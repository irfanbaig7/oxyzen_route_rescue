import "../styles/header.css";

export default function Header({ running, supplied, paused }) {
  const statusText = running
    ? "FIRE SIMULATION LIVE"
    : supplied
    ? "O₂ SUPPLY ACTIVE"
    : paused
    ? "FIRE PAUSED"
    : "SIMULATION STOPPED";

  return (
    <header className="header">
      <div className="brand">
        <div className="brand-icon">+</div>
        <div>
          <h1>OXYGEN ROUTE RESCUE</h1>
          <p>Emergency Hospital Oxygen Network</p>
        </div>
      </div>

      <div className={running ? "system-status live" : "system-status stopped"}>
        <span></span>
        {statusText}
      </div>
    </header>
  );
}

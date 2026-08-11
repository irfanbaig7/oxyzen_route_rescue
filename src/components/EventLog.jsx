import "../styles/event.css";

export default function EventLog({ event }) {
  return (
    <section className="event">
      <div className="event-title">LIVE EVENT LOG</div>
      <p>
        <span>●</span>
        {event}
      </p>
      <small>One pipe melts every 1.5 seconds.</small>
    </section>
  );
}

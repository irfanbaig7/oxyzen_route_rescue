import { useState } from "react";

import { nodes } from "./data/nodes.js";
import { pipes } from "./data/pipes.js";
import { dijkstra } from "./utils/dijkstra.js";
import { useFireSimulation } from "./hooks/useFireSimulation.js";

import Header from "./components/Header.jsx";
import StatsBar from "./components/StatsBar.jsx";
import IntegrityBar from "./components/IntegrityBar.jsx";
import NetworkMap from "./components/NetworkMap.jsx";
import Legend from "./components/Legend.jsx";
import Controls from "./components/Controls.jsx";
import EventLog from "./components/EventLog.jsx";
import WarningOverlay from "./components/WarningOverlay.jsx";

import "./styles/layout.css";

export default function App() {
  const [event, setEvent] = useState("Emergency simulation started.");
  const [activeRoute, setActiveRoute] = useState([]);
  const [routeCost, setRouteCost] = useState(null);
  const [supplied, setSupplied] = useState(false);
  const [warning, setWarning] = useState(false);

  const {
    meltedPipes,
    meltingPipe,
    running,
    paused,
    toggle,
    stop,
    reset: resetFire,
  } = useFireSimulation({
    totalPipes: pipes.length,
    meltDelay: 1500,
    onEvent: setEvent,
    onAllMelted: () => {
      setWarning(true);
      setEvent("CRITICAL: All pipes are melted.");
    },
  });

  const integrityPct = Math.round(
    ((pipes.length - meltedPipes.length) / pipes.length) * 100
  );

  // Is this specific pipe part of the currently highlighted Dijkstra route?
  const isRoutePipe = (pipe) => {
    if (activeRoute.length < 2) return false;

    for (let i = 0; i < activeRoute.length - 1; i++) {
      const a = activeRoute[i];
      const b = activeRoute[i + 1];

      if (
        (pipe.from === a && pipe.to === b) ||
        (pipe.from === b && pipe.to === a)
      ) {
        return true;
      }
    }
    return false;
  };

  const handleSupplyOxygen = () => {
    stop();

    const result = dijkstra(pipes, meltedPipes);

    if (!result) {
      setActiveRoute([]);
      setRouteCost(null);
      setSupplied(false);
      setWarning(true);
      setEvent("CRITICAL: No oxygen route available.");
      return;
    }

    setActiveRoute(result.route);
    setRouteCost(result.cost);
    setSupplied(true);
    setEvent(
      `✓ O₂ supplied. Dijkstra found fastest route with cost ${result.cost}.`
    );
  };

  const handleReset = () => {
    resetFire();
    setActiveRoute([]);
    setRouteCost(null);
    setSupplied(false);
    setWarning(false);
    setEvent("System reset. Simulation restarted.");
  };

  return (
    <div className="app">
      <Header running={running} supplied={supplied} paused={paused} />

      <StatsBar
        running={running}
        supplied={supplied}
        totalPipes={pipes.length}
        activePipes={pipes.length - meltedPipes.length}
        routeCost={routeCost}
      />

      <IntegrityBar pct={integrityPct} />

      <section className="map-card">
        <NetworkMap
          nodes={nodes}
          pipes={pipes}
          meltedPipes={meltedPipes}
          meltingPipe={meltingPipe}
          isRoutePipe={isRoutePipe}
          activeRoute={activeRoute}
          supplied={supplied}
          meltedCount={meltedPipes.length}
          integrityPct={integrityPct}
        />
        <Legend />
      </section>

      <Controls
        supplied={supplied}
        paused={paused}
        warning={warning}
        onSupply={handleSupplyOxygen}
        onTogglePause={toggle}
        onReset={handleReset}
      />

      <EventLog event={event} />

      <WarningOverlay visible={warning} onReset={handleReset} />
    </div>
  );
}

import { useEffect, useRef, useState } from "react";

/**
 * Owns the "one pipe melts every `meltDelay` ms" timer logic.
 * Knows nothing about Dijkstra, oxygen, or UI — it just melts pipe
 * indexes one at a time and reports what happened via callbacks.
 *
 * @param {number} totalPipes   how many pipes exist in total
 * @param {number} meltDelay    ms a pipe stays "melting" before it's removed
 * @param {(text: string) => void} onEvent      called with a log message
 * @param {() => void} onAllMelted              called once every pipe is gone
 */
export function useFireSimulation({
  totalPipes,
  meltDelay = 1500,
  onEvent,
  onAllMelted,
}) {
  const [meltedPipes, setMeltedPipes] = useState([]);
  const [meltingPipe, setMeltingPipe] = useState(null);
  const [running, setRunning] = useState(true);
  const [paused, setPaused] = useState(false);

  // Keep the latest callbacks in refs so the timer effect below doesn't
  // need them in its dependency array (they're new functions every
  // render in the parent component).
  const onEventRef = useRef(onEvent);
  const onAllMeltedRef = useRef(onAllMelted);

  useEffect(() => {
    onEventRef.current = onEvent;
  }, [onEvent]);

  useEffect(() => {
    onAllMeltedRef.current = onAllMelted;
  }, [onAllMelted]);

  useEffect(() => {
    if (!running) return;

    let cancelled = false;
    let nextTimer;
    let removeTimer;

    const meltNextPipe = () => {
      setMeltedPipes((current) => {
        const available = Array.from({ length: totalPipes }, (_, i) => i).filter(
          (index) => !current.includes(index)
        );

        if (available.length === 0) {
          setRunning(false);
          onAllMeltedRef.current?.();
          return current;
        }

        const randomPipe =
          available[Math.floor(Math.random() * available.length)];

        setMeltingPipe(randomPipe);
        onEventRef.current?.(`🔥 Pipe ${randomPipe + 1} is melting...`);

        removeTimer = setTimeout(() => {
          if (cancelled) return;

          setMeltedPipes((prev) => [...prev, randomPipe]);
          setMeltingPipe(null);
          onEventRef.current?.(`Pipe ${randomPipe + 1} melted.`);

          nextTimer = setTimeout(meltNextPipe, 0);
        }, meltDelay);

        return current;
      });
    };

    meltNextPipe();

    return () => {
      cancelled = true;
      clearTimeout(nextTimer);
      clearTimeout(removeTimer);
    };
  }, [running, totalPipes, meltDelay]);

  const toggle = () => {
    setRunning((prev) => {
      const next = !prev;
      setPaused(!next);
      if (!next) setMeltingPipe(null);
      onEventRef.current?.(
        next ? "Fire simulation resumed." : "Fire simulation paused."
      );
      return next;
    });
  };

  // Force-stop without touching melted state (used when O2 is supplied).
  const stop = () => {
    setRunning(false);
    setMeltingPipe(null);
  };

  const reset = () => {
    setMeltedPipes([]);
    setMeltingPipe(null);
    setPaused(false);
    setRunning(true);
  };

  return { meltedPipes, meltingPipe, running, paused, toggle, stop, reset };
}

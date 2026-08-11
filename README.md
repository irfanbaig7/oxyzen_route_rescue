# Oxygen Route Rescue

DSA project: a hospital oxygen-pipe network catches fire (one random pipe
melts every 1.5s). Clicking **SUPPLY O2** runs **Dijkstra's algorithm** on
the network's current (post-fire) state to find and highlight the fastest
surviving route from the O2 source to the ICU.

## Run it

```bash
npm install
npm run dev
```

Then open the printed localhost URL.

## Folder structure

```
src/
  main.jsx                 entry point, mounts <App />
  App.jsx                  top-level state + wiring only, no markup logic

  data/
    nodes.js                node list (id, label, x%, y%, type)
    pipes.js                edge list (from, to, weight)

  utils/
    dijkstra.js              pure Dijkstra implementation + getNode() helper

  hooks/
    useFireSimulation.js      owns the "melt one pipe every N ms" timer logic

  components/
    Header.jsx                title + live status pill
    StatsBar.jsx               4 stat cards (network state, pipes, cost)
    IntegrityBar.jsx           thin progress bar showing % network intact
    NetworkMap.jsx             the SVG pipe network + nodes
    Legend.jsx                 color legend under the map
    Controls.jsx               Supply O2 / Pause / Reset buttons
    EventLog.jsx                single-line live event message
    WarningOverlay.jsx         "no route available" modal

  styles/
    base.css                   global reset + page background
    header.css / stats.css / integrity.css / map.css / legend.css /
    controls.css / event.css / warning.css
                                one stylesheet per component, imported
                                directly inside that component file
```

## How the algorithm plugs in

`utils/dijkstra.js` takes the full `pipes` array and the list of currently
melted pipe indexes, and returns `{ route, cost }` for the shortest
remaining path from `"source"` to `"icu"` (or `null` if none exists). It
has no React or timer code in it — you can unit test it on its own.

`hooks/useFireSimulation.js` is the only place that touches timers. It
melts one pipe at a time, calls `onEvent(text)` for every log line, and
calls `onAllMelted()` once no pipes are left. `App.jsx` just reacts to
those callbacks.

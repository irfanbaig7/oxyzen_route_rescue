import { nodes } from "../data/nodes.js";

// Look up a node object by its id.
export function getNode(id) {
  return nodes.find((node) => node.id === id);
}

/**
 * Runs Dijkstra's algorithm on the pipe network, ignoring any pipe
 * whose index is inside `meltedPipes`.
 *
 * @param {Array} pipes - full pipe list ({ from, to, weight })
 * @param {number[]} meltedPipes - indexes into `pipes` that are melted
 *                                  (i.e. unusable) right now
 * @returns {{ route: string[], cost: number } | null}
 *          the ordered list of node ids from "source" to "icu" and the
 *          total cost, or null if no path exists anymore.
 */
export function dijkstra(pipes, meltedPipes) {
  const distance = {};
  const previous = {};
  const visited = new Set();

  nodes.forEach((node) => {
    distance[node.id] = Infinity;
    previous[node.id] = null;
  });

  distance.source = 0;

  while (true) {
    let current = null;
    let smallest = Infinity;

    for (const node of nodes) {
      if (!visited.has(node.id) && distance[node.id] < smallest) {
        smallest = distance[node.id];
        current = node.id;
      }
    }

    if (current === null) break;
    if (current === "icu") break;

    visited.add(current);

    pipes.forEach((pipe, index) => {
      if (meltedPipes.includes(index)) return;

      let neighbor = null;
      if (pipe.from === current) neighbor = pipe.to;
      else if (pipe.to === current) neighbor = pipe.from;

      if (!neighbor || visited.has(neighbor)) return;

      const newDistance = distance[current] + pipe.weight;
      if (newDistance < distance[neighbor]) {
        distance[neighbor] = newDistance;
        previous[neighbor] = current;
      }
    });
  }

  if (distance.icu === Infinity) return null;

  const route = [];
  let current = "icu";
  while (current !== null) {
    route.unshift(current);
    current = previous[current];
  }

  return { route, cost: distance.icu };
}

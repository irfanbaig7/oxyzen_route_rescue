// Every pipe (edge) in the oxygen network.
// weight = how "costly"/slow that pipe segment is for Dijkstra.
// The array index of each pipe is what the fire simulation and
// Dijkstra both use to refer to a specific pipe.

export const pipes = [
  { from: "source", to: "a", weight: 4 },
  { from: "source", to: "b", weight: 2 },
  { from: "source", to: "c", weight: 3 },
  { from: "source", to: "d", weight: 5 },
  { from: "source", to: "e", weight: 7 },

  { from: "a", to: "b", weight: 2 },
  { from: "b", to: "c", weight: 2 },
  { from: "c", to: "d", weight: 2 },
  { from: "d", to: "e", weight: 2 },

  { from: "a", to: "f", weight: 3 },
  { from: "a", to: "g", weight: 4 },
  { from: "b", to: "g", weight: 2 },
  { from: "b", to: "h", weight: 3 },
  { from: "c", to: "h", weight: 2 },
  { from: "c", to: "i", weight: 4 },
  { from: "d", to: "i", weight: 2 },
  { from: "d", to: "j", weight: 3 },
  { from: "e", to: "j", weight: 2 },
  { from: "e", to: "k", weight: 4 },

  { from: "f", to: "g", weight: 2 },
  { from: "g", to: "h", weight: 2 },
  { from: "h", to: "i", weight: 2 },
  { from: "i", to: "j", weight: 2 },
  { from: "j", to: "k", weight: 2 },

  { from: "f", to: "h", weight: 5 },
  { from: "g", to: "i", weight: 4 },
  { from: "h", to: "j", weight: 4 },
  { from: "i", to: "k", weight: 5 },

  { from: "f", to: "l", weight: 4 },
  { from: "g", to: "l", weight: 3 },
  { from: "g", to: "m", weight: 2 },
  { from: "h", to: "m", weight: 3 },
  { from: "h", to: "n", weight: 2 },
  { from: "i", to: "n", weight: 3 },
  { from: "i", to: "o", weight: 2 },
  { from: "j", to: "o", weight: 4 },
  { from: "j", to: "p", weight: 3 },
  { from: "k", to: "p", weight: 2 },

  { from: "l", to: "m", weight: 2 },
  { from: "m", to: "n", weight: 2 },
  { from: "n", to: "o", weight: 2 },
  { from: "o", to: "p", weight: 2 },

  { from: "l", to: "n", weight: 5 },
  { from: "m", to: "o", weight: 4 },
  { from: "n", to: "p", weight: 5 },

  { from: "l", to: "q", weight: 4 },
  { from: "m", to: "q", weight: 3 },
  { from: "m", to: "r", weight: 2 },
  { from: "n", to: "r", weight: 3 },
  { from: "n", to: "s", weight: 2 },
  { from: "o", to: "s", weight: 3 },
  { from: "o", to: "t", weight: 2 },
  { from: "p", to: "t", weight: 4 },
  { from: "p", to: "u", weight: 3 },
  { from: "p", to: "v", weight: 4 },

  { from: "q", to: "r", weight: 2 },
  { from: "r", to: "s", weight: 2 },
  { from: "s", to: "t", weight: 2 },
  { from: "t", to: "u", weight: 2 },
  { from: "u", to: "v", weight: 2 },

  { from: "q", to: "s", weight: 5 },
  { from: "r", to: "t", weight: 4 },
  { from: "s", to: "u", weight: 4 },
  { from: "t", to: "v", weight: 5 },

  { from: "q", to: "w", weight: 4 },
  { from: "r", to: "w", weight: 3 },
  { from: "r", to: "x", weight: 4 },
  { from: "s", to: "x", weight: 2 },
  { from: "s", to: "y", weight: 3 },
  { from: "t", to: "y", weight: 2 },
  { from: "t", to: "z", weight: 4 },
  { from: "u", to: "z", weight: 2 },
  { from: "v", to: "z", weight: 3 },

  { from: "w", to: "x", weight: 2 },
  { from: "x", to: "y", weight: 2 },
  { from: "y", to: "z", weight: 2 },

  { from: "w", to: "y", weight: 5 },
  { from: "x", to: "z", weight: 4 },

  { from: "w", to: "aa", weight: 4 },
  { from: "x", to: "aa", weight: 3 },
  { from: "x", to: "ab", weight: 2 },
  { from: "y", to: "ab", weight: 2 },
  { from: "y", to: "ac", weight: 3 },
  { from: "z", to: "ac", weight: 2 },

  { from: "aa", to: "ab", weight: 2 },
  { from: "ab", to: "ac", weight: 2 },

  { from: "aa", to: "icu", weight: 6 },
  { from: "ab", to: "icu", weight: 2 },
  { from: "ac", to: "icu", weight: 4 },
];

// Every node in the oxygen network.
// x / y are percentage positions inside the map area (0-100).
// type "source" = oxygen tank, type "icu" = destination. Everything
// else is a regular junction node.

export const nodes = [
  { id: "source", label: "O₂", x: 5, y: 50, type: "source" },

  { id: "a", label: "A", x: 15, y: 15 },
  { id: "b", label: "B", x: 15, y: 32 },
  { id: "c", label: "C", x: 15, y: 50 },
  { id: "d", label: "D", x: 15, y: 68 },
  { id: "e", label: "E", x: 15, y: 85 },

  { id: "f", label: "F", x: 30, y: 12 },
  { id: "g", label: "G", x: 30, y: 28 },
  { id: "h", label: "H", x: 30, y: 45 },
  { id: "i", label: "I", x: 30, y: 62 },
  { id: "j", label: "J", x: 30, y: 78 },
  { id: "k", label: "K", x: 30, y: 90 },

  { id: "l", label: "L", x: 45, y: 15 },
  { id: "m", label: "M", x: 45, y: 32 },
  { id: "n", label: "N", x: 45, y: 50 },
  { id: "o", label: "O", x: 45, y: 68 },
  { id: "p", label: "P", x: 45, y: 85 },

  { id: "q", label: "Q", x: 60, y: 12 },
  { id: "r", label: "R", x: 60, y: 28 },
  { id: "s", label: "S", x: 60, y: 45 },
  { id: "t", label: "T", x: 60, y: 62 },
  { id: "u", label: "U", x: 60, y: 78 },
  { id: "v", label: "V", x: 60, y: 90 },

  { id: "w", label: "W", x: 75, y: 20 },
  { id: "x", label: "X", x: 75, y: 38 },
  { id: "y", label: "Y", x: 75, y: 58 },
  { id: "z", label: "Z", x: 75, y: 78 },

  { id: "aa", label: "AA", x: 86, y: 32 },
  { id: "ab", label: "AB", x: 86, y: 50 },
  { id: "ac", label: "AC", x: 86, y: 68 },

  { id: "icu", label: "ICU", x: 96, y: 50, type: "icu" },
];

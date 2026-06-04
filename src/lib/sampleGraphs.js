export function createSampleGraph(weighted = true) {
  const nodes = [
    { id: 'A', x: 150, y: 120 },
    { id: 'B', x: 350, y: 80 },
    { id: 'C', x: 550, y: 120 },
    { id: 'D', x: 150, y: 300 },
    { id: 'E', x: 350, y: 260 },
    { id: 'F', x: 550, y: 300 },
    { id: 'G', x: 350, y: 420 },
  ];

  const edges = [
    { id: 'e1', from: 'A', to: 'B', weight: weighted ? 4 : 1 },
    { id: 'e2', from: 'A', to: 'D', weight: weighted ? 2 : 1 },
    { id: 'e3', from: 'B', to: 'C', weight: weighted ? 3 : 1 },
    { id: 'e4', from: 'B', to: 'E', weight: weighted ? 1 : 1 },
    { id: 'e5', from: 'C', to: 'F', weight: weighted ? 5 : 1 },
    { id: 'e6', from: 'D', to: 'E', weight: weighted ? 3 : 1 },
    { id: 'e7', from: 'D', to: 'G', weight: weighted ? 6 : 1 },
    { id: 'e8', from: 'E', to: 'F', weight: weighted ? 2 : 1 },
    { id: 'e9', from: 'E', to: 'G', weight: weighted ? 4 : 1 },
    { id: 'e10', from: 'F', to: 'G', weight: weighted ? 7 : 1 },
  ];

  return { nodes, edges };
}
// Each algorithm returns an array of "steps"
// Each step: { type, description, highlightNodes, highlightEdges, activeNode, visitedNodes, visitedEdges, distances, path }

function getNeighbors(nodes, edges, nodeId, directed) {
  const neighbors = [];
  for (const edge of edges) {
    if (edge.from === nodeId) {
      neighbors.push({ node: edge.to, weight: edge.weight, edgeId: edge.id });
    }
    if (!directed && edge.to === nodeId) {
      neighbors.push({ node: edge.from, weight: edge.weight, edgeId: edge.id });
    }
  }
  return neighbors;
}

export function runBFS(nodes, edges, startId, endId, directed) {
  const steps = [];
  const visited = new Set();
  const queue = [startId];
  visited.add(startId);
  const visitedNodes = new Set();
  const visitedEdges = new Set();

  steps.push({
    description: `Initialize BFS from node ${startId}. Add it to the queue.`,
    highlightNodes: new Set([startId]),
    highlightEdges: new Set(),
    activeNode: startId,
    visitedNodes: new Set([startId]),
    visitedEdges: new Set(),
    queue: [...queue],
  });

  while (queue.length > 0) {
    const current = queue.shift();
    visitedNodes.add(current);

    steps.push({
      description: `Dequeue node ${current}. Process it.`,
      highlightNodes: new Set([current]),
      highlightEdges: new Set(),
      activeNode: current,
      visitedNodes: new Set(visitedNodes),
      visitedEdges: new Set(visitedEdges),
      queue: [...queue],
    });

    const neighbors = getNeighbors(nodes, edges, current, directed);
    for (const { node: neighbor, edgeId } of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        visitedNodes.add(neighbor);
        visitedEdges.add(edgeId);
        queue.push(neighbor);

        steps.push({
          description: `Visit neighbor ${neighbor} from node ${current}. Add to queue.`,
          highlightNodes: new Set([current, neighbor]),
          highlightEdges: new Set([edgeId]),
          activeNode: neighbor,
          visitedNodes: new Set(visitedNodes),
          visitedEdges: new Set(visitedEdges),
          queue: [...queue],
        });
      }
    }
  }

  steps.push({
    description: `BFS complete. All reachable nodes visited.`,
    highlightNodes: new Set(),
    highlightEdges: new Set(),
    activeNode: null,
    visitedNodes: new Set(visitedNodes),
    visitedEdges: new Set(visitedEdges),
    queue: [],
  });

  return steps;
}

export function runDFS(nodes, edges, startId, endId, directed) {
  const steps = [];
  const visited = new Set();
  const stack = [startId];
  const visitedNodes = new Set();
  const visitedEdges = new Set();

  steps.push({
    description: `Initialize DFS from node ${startId}. Push it to the stack.`,
    highlightNodes: new Set([startId]),
    highlightEdges: new Set(),
    activeNode: startId,
    visitedNodes: new Set(),
    visitedEdges: new Set(),
    stack: [...stack],
  });

  while (stack.length > 0) {
    const current = stack.pop();
    if (visited.has(current)) continue;

    visited.add(current);
    visitedNodes.add(current);

    steps.push({
      description: `Pop node ${current} from stack. Mark as visited.`,
      highlightNodes: new Set([current]),
      highlightEdges: new Set(),
      activeNode: current,
      visitedNodes: new Set(visitedNodes),
      visitedEdges: new Set(visitedEdges),
      stack: [...stack],
    });

    const neighbors = getNeighbors(nodes, edges, current, directed);
    for (const { node: neighbor, edgeId } of neighbors) {
      if (!visited.has(neighbor)) {
        stack.push(neighbor);
        visitedEdges.add(edgeId);

        steps.push({
          description: `Push unvisited neighbor ${neighbor} onto stack.`,
          highlightNodes: new Set([current, neighbor]),
          highlightEdges: new Set([edgeId]),
          activeNode: current,
          visitedNodes: new Set(visitedNodes),
          visitedEdges: new Set(visitedEdges),
          stack: [...stack],
        });
      }
    }
  }

  steps.push({
    description: `DFS complete. All reachable nodes visited.`,
    highlightNodes: new Set(),
    highlightEdges: new Set(),
    activeNode: null,
    visitedNodes: new Set(visitedNodes),
    visitedEdges: new Set(visitedEdges),
    stack: [],
  });

  return steps;
}

export function runDijkstra(nodes, edges, startId, endId, directed) {
  const steps = [];
  const dist = {};
  const prev = {};
  const visited = new Set();
  const visitedNodes = new Set();
  const visitedEdges = new Set();

  for (const node of nodes) {
    dist[node.id] = Infinity;
    prev[node.id] = null;
  }
  dist[startId] = 0;

  steps.push({
    description: `Initialize: dist[${startId}] = 0, all others = ∞`,
    highlightNodes: new Set([startId]),
    highlightEdges: new Set(),
    activeNode: startId,
    visitedNodes: new Set(),
    visitedEdges: new Set(),
    distances: { ...dist },
    path: [],
  });

  const pq = [{ node: startId, dist: 0 }];

  while (pq.length > 0) {
    pq.sort((a, b) => a.dist - b.dist);
    const { node: u } = pq.shift();

    if (visited.has(u)) continue;
    visited.add(u);
    visitedNodes.add(u);

    steps.push({
      description: `Extract min: node ${u} with dist = ${dist[u] === Infinity ? '∞' : dist[u]}`,
      highlightNodes: new Set([u]),
      highlightEdges: new Set(),
      activeNode: u,
      visitedNodes: new Set(visitedNodes),
      visitedEdges: new Set(visitedEdges),
      distances: { ...dist },
      path: [],
    });

    if (u === endId) break;

    const neighbors = getNeighbors(nodes, edges, u, directed);
    for (const { node: v, weight, edgeId } of neighbors) {
      if (visited.has(v)) continue;
      const newDist = dist[u] + weight;

      steps.push({
        description: `Relax edge (${u} → ${v}): ${dist[u]} + ${weight} = ${newDist} ${newDist < dist[v] ? '< ' + (dist[v] === Infinity ? '∞' : dist[v]) + ' ✓ Update!' : '>= ' + dist[v] + ' ✗ Skip'}`,
        highlightNodes: new Set([u, v]),
        highlightEdges: new Set([edgeId]),
        activeNode: u,
        visitedNodes: new Set(visitedNodes),
        visitedEdges: new Set(visitedEdges),
        distances: { ...dist },
        path: [],
      });

      if (newDist < dist[v]) {
        dist[v] = newDist;
        prev[v] = u;
        visitedEdges.add(edgeId);
        pq.push({ node: v, dist: newDist });

        steps.push({
          description: `Updated dist[${v}] = ${newDist}`,
          highlightNodes: new Set([v]),
          highlightEdges: new Set([edgeId]),
          activeNode: v,
          visitedNodes: new Set(visitedNodes),
          visitedEdges: new Set(visitedEdges),
          distances: { ...dist },
          path: [],
        });
      }
    }
  }

  // Reconstruct path
  if (endId && dist[endId] !== Infinity) {
    const path = [];
    const pathEdges = new Set();
    let curr = endId;
    while (curr !== null) {
      path.unshift(curr);
      if (prev[curr] !== null) {
        const edge = edges.find(e =>
          (e.from === prev[curr] && e.to === curr) ||
          (!directed && e.from === curr && e.to === prev[curr])
        );
        if (edge) pathEdges.add(edge.id);
      }
      curr = prev[curr];
    }

    steps.push({
      description: `Shortest path from ${startId} to ${endId}: ${path.join(' → ')} (distance: ${dist[endId]})`,
      highlightNodes: new Set(path),
      highlightEdges: pathEdges,
      activeNode: null,
      visitedNodes: new Set(visitedNodes),
      visitedEdges: new Set(visitedEdges),
      distances: { ...dist },
      path: path,
    });
  } else {
    steps.push({
      description: endId ? `No path found from ${startId} to ${endId}` : `Dijkstra complete.`,
      highlightNodes: new Set(),
      highlightEdges: new Set(),
      activeNode: null,
      visitedNodes: new Set(visitedNodes),
      visitedEdges: new Set(visitedEdges),
      distances: { ...dist },
      path: [],
    });
  }

  return steps;
}

export function runBellmanFord(nodes, edges, startId, endId, directed) {
  const steps = [];
  const dist = {};
  const prev = {};
  const visitedEdges = new Set();
  const visitedNodes = new Set([startId]);

  for (const node of nodes) {
    dist[node.id] = Infinity;
    prev[node.id] = null;
  }
  dist[startId] = 0;

  steps.push({
    description: `Initialize: dist[${startId}] = 0, all others = ∞`,
    highlightNodes: new Set([startId]),
    highlightEdges: new Set(),
    activeNode: startId,
    visitedNodes: new Set(visitedNodes),
    visitedEdges: new Set(),
    distances: { ...dist },
    path: [],
  });

  const allEdges = [];
  for (const edge of edges) {
    allEdges.push({ from: edge.from, to: edge.to, weight: edge.weight, id: edge.id });
    if (!directed) {
      allEdges.push({ from: edge.to, to: edge.from, weight: edge.weight, id: edge.id });
    }
  }

  for (let i = 0; i < nodes.length - 1; i++) {
    steps.push({
      description: `Iteration ${i + 1} of ${nodes.length - 1}`,
      highlightNodes: new Set(),
      highlightEdges: new Set(),
      activeNode: null,
      visitedNodes: new Set(visitedNodes),
      visitedEdges: new Set(visitedEdges),
      distances: { ...dist },
      path: [],
    });

    let updated = false;
    for (const edge of allEdges) {
      if (dist[edge.from] === Infinity) continue;
      const newDist = dist[edge.from] + edge.weight;

      if (newDist < dist[edge.to]) {
        dist[edge.to] = newDist;
        prev[edge.to] = edge.from;
        visitedEdges.add(edge.id);
        visitedNodes.add(edge.to);
        updated = true;

        steps.push({
          description: `Relax (${edge.from} → ${edge.to}): ${dist[edge.from]} + ${edge.weight} = ${newDist} < ${dist[edge.to] === Infinity ? '∞' : dist[edge.to] + edge.weight}. Update dist[${edge.to}] = ${newDist}`,
          highlightNodes: new Set([edge.from, edge.to]),
          highlightEdges: new Set([edge.id]),
          activeNode: edge.to,
          visitedNodes: new Set(visitedNodes),
          visitedEdges: new Set(visitedEdges),
          distances: { ...dist },
          path: [],
        });
      }
    }
    if (!updated) {
      steps.push({
        description: `No updates in iteration ${i + 1}. Early termination.`,
        highlightNodes: new Set(),
        highlightEdges: new Set(),
        activeNode: null,
        visitedNodes: new Set(visitedNodes),
        visitedEdges: new Set(visitedEdges),
        distances: { ...dist },
        path: [],
      });
      break;
    }
  }

  // Reconstruct path
  if (endId && dist[endId] !== Infinity) {
    const path = [];
    const pathEdges = new Set();
    let curr = endId;
    while (curr !== null) {
      path.unshift(curr);
      if (prev[curr] !== null) {
        const edge = edges.find(e =>
          (e.from === prev[curr] && e.to === curr) ||
          (!directed && e.from === curr && e.to === prev[curr])
        );
        if (edge) pathEdges.add(edge.id);
      }
      curr = prev[curr];
    }

    steps.push({
      description: `Shortest path: ${path.join(' → ')} (distance: ${dist[endId]})`,
      highlightNodes: new Set(path),
      highlightEdges: pathEdges,
      activeNode: null,
      visitedNodes: new Set(visitedNodes),
      visitedEdges: new Set(visitedEdges),
      distances: { ...dist },
      path: path,
    });
  } else {
    steps.push({
      description: `Bellman-Ford complete.`,
      highlightNodes: new Set(),
      highlightEdges: new Set(),
      activeNode: null,
      visitedNodes: new Set(visitedNodes),
      visitedEdges: new Set(visitedEdges),
      distances: { ...dist },
      path: [],
    });
  }

  return steps;
}

export function runPrim(nodes, edges, startId, endId, directed) {
  const steps = [];
  const visited = new Set();
  const mstEdges = new Set();
  const visitedNodes = new Set();

  visited.add(startId);
  visitedNodes.add(startId);

  steps.push({
    description: `Start Prim's from node ${startId}. Add it to MST.`,
    highlightNodes: new Set([startId]),
    highlightEdges: new Set(),
    activeNode: startId,
    visitedNodes: new Set(visitedNodes),
    visitedEdges: new Set(),
    mstWeight: 0,
  });

  let totalWeight = 0;

  while (visited.size < nodes.length) {
    let minEdge = null;
    let minWeight = Infinity;

    for (const edge of edges) {
      const fromVisited = visited.has(edge.from);
      const toVisited = visited.has(edge.to);

      if ((fromVisited && !toVisited) || (!fromVisited && toVisited)) {
        if (edge.weight < minWeight) {
          minWeight = edge.weight;
          minEdge = edge;
        }
      }
    }

    if (!minEdge) break;

    const newNode = visited.has(minEdge.from) ? minEdge.to : minEdge.from;
    visited.add(newNode);
    visitedNodes.add(newNode);
    mstEdges.add(minEdge.id);
    totalWeight += minEdge.weight;

    steps.push({
      description: `Add edge (${minEdge.from} — ${minEdge.to}) with weight ${minEdge.weight}. New node: ${newNode}. MST weight: ${totalWeight}`,
      highlightNodes: new Set([newNode]),
      highlightEdges: new Set([minEdge.id]),
      activeNode: newNode,
      visitedNodes: new Set(visitedNodes),
      visitedEdges: new Set(mstEdges),
      mstWeight: totalWeight,
    });
  }

  steps.push({
    description: `Prim's complete. MST weight: ${totalWeight}. Edges: ${mstEdges.size}`,
    highlightNodes: new Set(),
    highlightEdges: new Set(),
    activeNode: null,
    visitedNodes: new Set(visitedNodes),
    visitedEdges: new Set(mstEdges),
    mstWeight: totalWeight,
  });

  return steps;
}

export function runKruskal(nodes, edges, startId, endId, directed) {
  const steps = [];
  const parent = {};
  const rank = {};

  for (const node of nodes) {
    parent[node.id] = node.id;
    rank[node.id] = 0;
  }

  function find(x) {
    if (parent[x] !== x) parent[x] = find(parent[x]);
    return parent[x];
  }

  function union(x, y) {
    const px = find(x), py = find(y);
    if (px === py) return false;
    if (rank[px] < rank[py]) parent[px] = py;
    else if (rank[px] > rank[py]) parent[py] = px;
    else { parent[py] = px; rank[px]++; }
    return true;
  }

  const sortedEdges = [...edges].sort((a, b) => a.weight - b.weight);
  const mstEdges = new Set();
  const visitedNodes = new Set();
  let totalWeight = 0;

  steps.push({
    description: `Sort all ${edges.length} edges by weight. Process them in order.`,
    highlightNodes: new Set(),
    highlightEdges: new Set(),
    activeNode: null,
    visitedNodes: new Set(),
    visitedEdges: new Set(),
    mstWeight: 0,
  });

  for (const edge of sortedEdges) {
    steps.push({
      description: `Consider edge (${edge.from} — ${edge.to}) with weight ${edge.weight}.`,
      highlightNodes: new Set([edge.from, edge.to]),
      highlightEdges: new Set([edge.id]),
      activeNode: null,
      visitedNodes: new Set(visitedNodes),
      visitedEdges: new Set(mstEdges),
      mstWeight: totalWeight,
    });

    if (union(edge.from, edge.to)) {
      mstEdges.add(edge.id);
      visitedNodes.add(edge.from);
      visitedNodes.add(edge.to);
      totalWeight += edge.weight;

      steps.push({
        description: `✓ Add edge (${edge.from} — ${edge.to}). Different components → merge. MST weight: ${totalWeight}`,
        highlightNodes: new Set([edge.from, edge.to]),
        highlightEdges: new Set([edge.id]),
        activeNode: null,
        visitedNodes: new Set(visitedNodes),
        visitedEdges: new Set(mstEdges),
        mstWeight: totalWeight,
      });
    } else {
      steps.push({
        description: `✗ Skip edge (${edge.from} — ${edge.to}). Same component → would create cycle.`,
        highlightNodes: new Set([edge.from, edge.to]),
        highlightEdges: new Set([edge.id]),
        activeNode: null,
        visitedNodes: new Set(visitedNodes),
        visitedEdges: new Set(mstEdges),
        mstWeight: totalWeight,
      });
    }

    if (mstEdges.size === nodes.length - 1) break;
  }

  steps.push({
    description: `Kruskal's complete. MST weight: ${totalWeight}. Edges: ${mstEdges.size}`,
    highlightNodes: new Set(),
    highlightEdges: new Set(),
    activeNode: null,
    visitedNodes: new Set(visitedNodes),
    visitedEdges: new Set(mstEdges),
    mstWeight: totalWeight,
  });

  return steps;
}

export function runAlgorithm(algorithmId, nodes, edges, startId, endId, directed) {
  switch (algorithmId) {
    case 'bfs': return runBFS(nodes, edges, startId, endId, directed);
    case 'dfs': return runDFS(nodes, edges, startId, endId, directed);
    case 'dijkstra': return runDijkstra(nodes, edges, startId, endId, directed);
    case 'bellman-ford': return runBellmanFord(nodes, edges, startId, endId, directed);
    case 'prim': return runPrim(nodes, edges, startId, endId, directed);
    case 'kruskal': return runKruskal(nodes, edges, startId, endId, directed);
    default: return [];
  }
}
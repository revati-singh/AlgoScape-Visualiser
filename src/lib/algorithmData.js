// Export all algorithm data
export const ALGORITHM_CATEGORIES = [
  {
    name: "Traversal",
    algorithms: [
      {
        id: "bfs",
        name: "Breadth First Search",
        shortName: "BFS",
        requiresStart: true,
        requiresEnd: false,
        description: "BFS explores a graph level by level, visiting all neighbors of a node before moving to the next level. It uses a queue data structure to keep track of nodes to visit.",
        timeComplexity: "O(V + E)",
        spaceComplexity: "O(V)",
        pseudocode: "Queue-based traversal",
        cppCode: "// BFS Implementation",

        walkthrough: [
    "Start from the source node.",
    "Mark the source node as visited.",
    "Insert the source node into a queue.",
    "Remove a node from the queue.",
    "Visit all unvisited neighbors.",
    "Add newly visited neighbors to the queue.",
    "Repeat until the queue becomes empty."]
      },
      {
        id: "dfs",
        name: "Depth First Search",
        shortName: "DFS",
        requiresStart: true,
        requiresEnd: false,
        description: "DFS goes as deep as possible into a graph before backtracking. It uses a stack (or recursion) to keep track of nodes.",
        timeComplexity: "O(V + E)",
        spaceComplexity: "O(V)",
        pseudocode: "Stack-based traversal",
        cppCode: "// DFS Implementation"
      }
    ]
  },
  {
    name: "Shortest Path",
    algorithms: [
      {
        id: "dijkstra",
        name: "Dijkstra's Algorithm",
        shortName: "Dijkstra",
        requiresStart: true,
        requiresEnd: true, // Needs an end node to find the route
        description: "Finds the shortest path from a start node to all other nodes in a weighted graph with non-negative weights using a priority queue.",
        timeComplexity: "O((V + E) log V)",
        spaceComplexity: "O(V)",
        pseudocode: "Priority Queue-based pathfinding",
        cppCode: "// Dijkstra Implementation"
      },
      {
        id: "bellman-ford",
        name: "Bellman-Ford Algorithm",
        shortName: "Bellman-Ford",
        requiresStart: true,
        requiresEnd: true,
        description: "Computes shortest paths from a single source vertex to all other vertices. It is slower than Dijkstra but can handle negative edge weights.",
        timeComplexity: "O(V * E)",
        spaceComplexity: "O(V)",
        pseudocode: "Edge relaxation pathfinding",
        cppCode: "// Bellman-Ford Implementation"
      }
    ]
  },
  {
    name: "Minimum Spanning Tree",
    algorithms: [
      {
        id: "prim",
        name: "Prim's Algorithm",
        shortName: "Prim",
        requiresStart: true,
        requiresEnd: false,
        description: "Finds a Minimum Spanning Tree (MST) by greedily adding the lowest weight edge connected to the growing tree.",
        timeComplexity: "O((V + E) log V)",
        spaceComplexity: "O(V)",
        pseudocode: "Greedy tree growth",
        cppCode: "// Prim's Implementation"
      },
      {
        id: "kruskal",
        name: "Kruskal's Algorithm",
        shortName: "Kruskal",
        requiresStart: false, // Does not need a specific start node
        requiresEnd: false,
        description: "Finds a Minimum Spanning Tree (MST) by sorting all edges and adding them one by one, using a Disjoint Set to avoid cycles.",
        timeComplexity: "O(E log E)",
        spaceComplexity: "O(V)",
        pseudocode: "Disjoint Set edge sorting",
        cppCode: "// Kruskal's Implementation"
      }
    ]
  }
];

/**
 * @param {string} id
 * @returns {object | null}
 */
export function getAlgorithmById(id) {
  for (const category of ALGORITHM_CATEGORIES) {
    for (const algo of category.algorithms) {
      if (algo.id === id) {
        return algo;
      }
    }
  }
  return null;
}
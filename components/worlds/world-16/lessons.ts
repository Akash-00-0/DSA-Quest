import type { LearningContent, PracticeQuestion } from "../lessonTypes";

type Topic = LearningContent & { secondQuestion: PracticeQuestion };

export const worldSixteenLessons: Record<string, Topic> = {
  "w16-lesson-1": {
    overview: "A graph models objects as vertices and relationships as edges. It can represent roads, dependencies, social networks or grid movement.",
    concepts: [
      "Directed edges have a direction; undirected edges can be traversed both ways. Weighted edges carry a cost or distance.",
      "A path is a sequence of connected vertices. A cycle returns to its starting vertex; a connected undirected graph has a path between every pair.",
      "Degree counts incident edges in an undirected graph. Directed graphs distinguish incoming degree from outgoing degree."
    ],
    code: `// Undirected edges: 0--1, 1--2.
int vertices = 3, edges = 2;
int degreeOfOne = 2;
System.out.println(degreeOfOne); // 2`,
    walkthrough: "In 0--1--2, vertex 1 has two neighbours, and 0 reaches 2 through 1. Adding edge 2--0 creates a cycle.",
    pitfalls: "Graph conventions vary for self-loops and parallel edges. A directed path must follow edge directions.",
    question: { title: "Degree", prompt: "What is the degree of vertex 1 in 0--1--2?", example: "Output: 2", hint: "Count its incident edges." },
    secondQuestion: { title: "Cycle", prompt: "Does 0--1--2--0 contain a cycle?", example: "Output: yes", hint: "A path returns to its start." },
    links: [{ title: "Clone Graph", difficulty: "Medium", url: "https://leetcode.com/problems/clone-graph/" }]
  },
  "w16-lesson-2": {
    overview: "An adjacency list stores each vertex's neighbours; an adjacency matrix stores a cell for each possible pair of vertices.",
    concepts: [
      "An adjacency list uses O(V+E) space for a graph with V vertices and E stored edges, and efficiently iterates actual neighbours.",
      "An adjacency matrix uses O(V²) space and supports constant-time edge lookup. It can be useful for dense graphs.",
      "For an undirected edge u--v, add v to u's list and u to v's list. A directed edge adds only the specified direction."
    ],
    code: `int n = 3;
java.util.List<java.util.List<Integer>> graph = new java.util.ArrayList<>();
for (int i = 0; i < n; i++) graph.add(new java.util.ArrayList<>());
graph.get(0).add(1); graph.get(1).add(0);
graph.get(1).add(2); graph.get(2).add(1);
System.out.println(graph.get(1)); // [0, 2]`,
    walkthrough: "For edges 0--1 and 1--2, vertex 1's list is [0,2]. A matrix for three vertices has nine cells even when only a few edges exist.",
    pitfalls: "For an undirected adjacency list, remember both directions. Clarify whether E counts undirected edges or stored directed entries.",
    question: { title: "Neighbours", prompt: "List neighbours of 1 in 0--1--2.", example: "Output: [0,2]", hint: "Look at edges touching 1." },
    secondQuestion: { title: "Matrix size", prompt: "How many cells are in an adjacency matrix for 4 vertices?", example: "Output: 16", hint: "Use V×V." },
    links: [{ title: "Clone Graph", difficulty: "Medium", url: "https://leetcode.com/problems/clone-graph/" }]
  },
  "w16-lesson-3": {
    overview: "Breadth-first search (BFS) explores a graph in layers using a queue. In an unweighted graph, its first visit gives the shortest edge distance.",
    concepts: [
      "Mark the start and enqueue it. Remove a vertex, discover its unvisited neighbours, mark them immediately and enqueue them.",
      "Marking on enqueue prevents duplicate queue entries. Store distance[neighbour]=distance[current]+1 to track shortest edge count.",
      "With adjacency lists, BFS takes O(V+E) time and O(V) auxiliary space."
    ],
    code: `static int[] bfs(java.util.List<java.util.List<Integer>> graph, int start) {
    int[] dist = new int[graph.size()];
    java.util.Arrays.fill(dist, -1);
    java.util.Queue<Integer> q = new java.util.ArrayDeque<>();
    dist[start] = 0; q.add(start);
    while (!q.isEmpty()) {
        int u = q.remove();
        for (int v : graph.get(u)) if (dist[v] == -1) {
            dist[v] = dist[u] + 1;
            q.add(v);
        }
    }
    return dist;
} // valid start; unweighted graph`,
    walkthrough: "For 0--1--2, starting at 0 gives distances [0,1,2]. A disconnected vertex remains -1. BFS counts edges rather than arbitrary edge weights.",
    pitfalls: "BFS does not solve general weighted shortest paths. Validate the start index if it is not guaranteed.",
    question: { title: "Distance", prompt: "In 0--1--2, what is the BFS distance from 0 to 2?", example: "Output: 2", hint: "Count edges." },
    secondQuestion: { title: "Unreachable", prompt: "What distance does the code give an unreachable vertex?", example: "Output: -1", hint: "It is never discovered." },
    links: [{ title: "Shortest Path in Binary Matrix", difficulty: "Medium", url: "https://leetcode.com/problems/shortest-path-in-binary-matrix/" }]
  },
  "w16-lesson-4": {
    overview: "Depth-first search (DFS) explores one path as far as possible before backtracking.",
    concepts: [
      "Mark a vertex before exploring its neighbours. Recursion implicitly stores the path; an explicit stack is an iterative alternative.",
      "DFS finds reachable vertices and supports cycle detection, connected components and topological sorting with the right additional state.",
      "Adjacency-list DFS takes O(V+E) time and O(V) visited and stack space in the worst case."
    ],
    code: `static void dfs(int u, java.util.List<java.util.List<Integer>> graph,
                boolean[] seen) {
    seen[u] = true;
    for (int v : graph.get(u)) if (!seen[v]) dfs(v, graph, seen);
}`,
    walkthrough: "From 0 in 0--1--2, DFS marks 0, then 1, then 2. A separate disconnected vertex remains unvisited until another DFS starts there.",
    pitfalls: "Neighbour iteration order affects traversal order. Recursive DFS may overflow Java's stack on a very deep graph.",
    question: { title: "Reachability", prompt: "From 0 in 0--1--2, which vertices can DFS visit?", example: "Output: 0,1,2", hint: "Follow each reachable edge." },
    secondQuestion: { title: "Cycles", prompt: "Why mark vertices in a cyclic graph?", example: "Output: to avoid revisiting indefinitely", hint: "A path can return to an earlier vertex." },
    links: [{ title: "Number of Islands", difficulty: "Medium", url: "https://leetcode.com/problems/number-of-islands/" }]
  },
  "w16-lesson-5": {
    overview: "A connected component of an undirected graph is a maximal group of mutually reachable vertices.",
    concepts: [
      "Scan all vertices. Whenever an unvisited vertex is found, start a DFS or BFS and count one new component.",
      "Each traversal marks exactly one component. Isolated vertices count as components of size one.",
      "The whole scan takes O(V+E) time with adjacency lists, not O(V) separate full traversals."
    ],
    code: `static int components(java.util.List<java.util.List<Integer>> graph) {
    boolean[] seen = new boolean[graph.size()];
    int count = 0;
    for (int i = 0; i < graph.size(); i++) if (!seen[i]) {
        count++;
        java.util.Queue<Integer> q = new java.util.ArrayDeque<>();
        seen[i] = true; q.add(i);
        while (!q.isEmpty()) {
            int u = q.remove();
            for (int v : graph.get(u)) if (!seen[v]) { seen[v] = true; q.add(v); }
        }
    }
    return count;
} // undirected graph`,
    walkthrough: "With edges 0--1 and 2--3 there are two components: {0,1} and {2,3}. Adding isolated vertex 4 makes three.",
    pitfalls: "For directed graphs, weak and strong connectivity are different concepts; this simple routine counts undirected components.",
    question: { title: "Components", prompt: "How many components are in 0--1 plus isolated vertex 2?", example: "Output: 2", hint: "An isolated vertex is its own component." },
    secondQuestion: { title: "Connected graph", prompt: "How many components does a nonempty connected undirected graph have?", example: "Output: 1", hint: "All vertices are mutually reachable." },
    links: [{ title: "Number of Provinces", difficulty: "Medium", url: "https://leetcode.com/problems/number-of-provinces/" }]
  },
  "w16-lesson-6": {
    overview: "Cycle detection depends on graph direction: the rule for an undirected parent edge differs from the rule for directed back edges.",
    concepts: [
      "In an undirected simple graph, DFS ignores the edge back to its parent; another visited neighbour indicates a cycle.",
      "In a directed graph, use three states: unvisited, active on the recursion path, and finished. An edge to an active vertex is a back edge and proves a cycle.",
      "Both approaches take O(V+E) time with adjacency lists. Parallel undirected edges require distinguishing edge identities."
    ],
    code: `static boolean directedCycle(int u, java.util.List<java.util.List<Integer>> graph,
                             int[] state) {
    state[u] = 1; // active
    for (int v : graph.get(u)) {
        if (state[v] == 1) return true;
        if (state[v] == 0 && directedCycle(v, graph, state)) return true;
    }
    state[u] = 2; // finished
    return false;
} // call from every state-0 vertex`,
    walkthrough: "Directed 0→1→2→0 has an edge to active 0, so a cycle exists. In 0→1→2 there is no return edge and no cycle.",
    pitfalls: "A directed edge to a finished vertex is not by itself a cycle. The outer loop must start DFS in every disconnected part.",
    question: { title: "Directed cycle", prompt: "Does 0→1→0 contain a directed cycle?", example: "Output: yes", hint: "The path returns to 0." },
    secondQuestion: { title: "Parent edge", prompt: "In an undirected DFS, is the edge back to the immediate parent alone a cycle?", example: "Output: no", hint: "It is the same edge traversed in reverse." },
    links: [{ title: "Course Schedule", difficulty: "Medium", url: "https://leetcode.com/problems/course-schedule/" }]
  },
  "w16-lesson-7": {
    overview: "A graph is bipartite if its vertices can be split into two groups so every edge connects different groups.",
    concepts: [
      "Color each component with two colors using BFS or DFS. Assign each newly discovered neighbour the opposite color.",
      "An edge between vertices of the same color proves the graph is not bipartite. An odd cycle is a common obstruction.",
      "Check every component, including isolated vertices. The algorithm takes O(V+E) time."
    ],
    code: `static boolean bipartite(java.util.List<java.util.List<Integer>> graph) {
    int[] color = new int[graph.size()];
    java.util.Arrays.fill(color, -1);
    for (int start = 0; start < graph.size(); start++) if (color[start] == -1) {
        java.util.Queue<Integer> q = new java.util.ArrayDeque<>();
        color[start] = 0; q.add(start);
        while (!q.isEmpty()) {
            int u = q.remove();
            for (int v : graph.get(u)) {
                if (color[v] == -1) { color[v] = 1 - color[u]; q.add(v); }
                else if (color[v] == color[u]) return false;
            }
        }
    }
    return true;
} // undirected graph`,
    walkthrough: "A chain 0--1--2 can be colored 0,1,0. A triangle requires its third edge to connect equal colors, so it is not bipartite.",
    pitfalls: "Check disconnected components. A self-loop makes a graph non-bipartite because its endpoints are the same vertex.",
    question: { title: "Chain", prompt: "Is 0--1--2 bipartite?", example: "Output: yes", hint: "Color 0 and 2 alike, 1 differently." },
    secondQuestion: { title: "Triangle", prompt: "Is a three-vertex cycle bipartite?", example: "Output: no", hint: "An odd cycle cannot alternate colors consistently." },
    links: [{ title: "Is Graph Bipartite?", difficulty: "Medium", url: "https://leetcode.com/problems/is-graph-bipartite/" }]
  },
  "w16-lesson-8": {
    overview: "A topological order lists vertices of a directed acyclic graph so every edge goes from an earlier vertex to a later one.",
    concepts: [
      "Kahn's algorithm starts with all zero-indegree vertices. Remove one, append it to the order, and decrement its neighbours' indegrees.",
      "When a neighbour's indegree becomes zero, enqueue it. If fewer than V vertices are removed, the graph contains a directed cycle.",
      "A DAG can have multiple valid orders. The algorithm takes O(V+E) time and O(V) space."
    ],
    code: `static java.util.List<Integer> topo(java.util.List<java.util.List<Integer>> graph) {
    int[] degree = new int[graph.size()];
    for (java.util.List<Integer> edges : graph) for (int v : edges) degree[v]++;
    java.util.Queue<Integer> q = new java.util.ArrayDeque<>();
    for (int i = 0; i < degree.length; i++) if (degree[i] == 0) q.add(i);
    java.util.List<Integer> order = new java.util.ArrayList<>();
    while (!q.isEmpty()) {
        int u = q.remove(); order.add(u);
        for (int v : graph.get(u)) if (--degree[v] == 0) q.add(v);
    }
    if (order.size() != graph.size()) throw new IllegalArgumentException("cycle");
    return order;
}`,
    walkthrough: "For 0→1 and 0→2, start with 0; then 1 and 2 become available. Both [0,1,2] and [0,2,1] are valid. A cycle has no complete order.",
    pitfalls: "Topological ordering applies to directed graphs and exists only for DAGs. An edge u→v requires u before v.",
    question: { title: "Order", prompt: "Give a topological order for 0→1→2.", example: "Output: [0,1,2]", hint: "Each prerequisite comes first." },
    secondQuestion: { title: "Cycle", prompt: "Can 0→1→0 have a topological order?", example: "Output: no", hint: "Each vertex would need to precede the other." },
    links: [{ title: "Course Schedule II", difficulty: "Medium", url: "https://leetcode.com/problems/course-schedule-ii/" }]
  },
  "w16-lesson-9": {
    overview: "Course scheduling models prerequisites as directed edges and checks whether all courses can be ordered.",
    concepts: [
      "If course b requires a, add edge a→b. A valid schedule is a topological order of this graph.",
      "A directed cycle means each course in that cycle waits on another, so completing all courses is impossible.",
      "Kahn's algorithm counts removed vertices; completing all V proves an order exists in O(V+E) time."
    ],
    code: `// prerequisites pair [course, prerequisite] becomes prerequisite -> course.
int course = 1, prerequisite = 0;
graph.get(prerequisite).add(course);
// Apply the topological sort from the preceding topic.`,
    walkthrough: "If course 1 requires 0, the edge is 0→1 and order [0,1] works. If 0 also requires 1, the cycle makes completion impossible.",
    pitfalls: "Do not reverse the prerequisite edge. A course with no prerequisites still needs a vertex in the graph.",
    question: { title: "Prerequisite", prompt: "If course 1 requires course 0, which comes first?", example: "Output: 0", hint: "The edge points from prerequisite to course." },
    secondQuestion: { title: "Mutual dependency", prompt: "Can courses 0 and 1 be completed if each requires the other?", example: "Output: no", hint: "The dependencies form a cycle." },
    links: [{ title: "Course Schedule", difficulty: "Medium", url: "https://leetcode.com/problems/course-schedule/" }, { title: "Course Schedule II", difficulty: "Medium", url: "https://leetcode.com/problems/course-schedule-ii/" }]
  },
  "w16-lesson-10": {
    overview: "Dijkstra's algorithm finds shortest paths from one source when every edge weight is non-negative.",
    concepts: [
      "Keep a tentative distance for each vertex and a min-priority queue of candidates. Repeatedly process the smallest current distance and relax outgoing edges.",
      "A relaxation improves dist[v] when dist[u]+weight is smaller. Skip stale queue entries whose distance no longer equals dist[u].",
      "With an adjacency list and heap, a common bound is O((V+E) log V) for simple graphs. Negative edges invalidate Dijkstra's finalisation rule."
    ],
    code: `// graph[u] contains long[]{destination, non-negative weight}.
static long[] dijkstra(java.util.List<java.util.List<long[]>> graph, int start) {
    long[] dist = new long[graph.size()];
    java.util.Arrays.fill(dist, Long.MAX_VALUE);
    java.util.PriorityQueue<long[]> q =
        new java.util.PriorityQueue<>(java.util.Comparator.comparingLong(x -> x[0]));
    dist[start] = 0; q.add(new long[]{0, start});
    while (!q.isEmpty()) {
        long[] entry = q.remove();
        long d = entry[0]; int u = (int) entry[1];
        if (d != dist[u]) continue;
        for (long[] edge : graph.get(u)) {
            int v = (int) edge[0]; long weight = edge[1];
            if (weight < 0 || d > Long.MAX_VALUE - weight)
                throw new IllegalArgumentException("invalid weight or overflow");
            if (d + weight < dist[v]) {
                dist[v] = d + weight;
                q.add(new long[]{dist[v], v});
            }
        }
    }
    return dist;
}`,
    walkthrough: "With edges 0→1 cost 5, 0→2 cost 1 and 2→1 cost 1, the best distance to 1 is 2 through 2, not the direct cost 5. An unreachable vertex remains Long.MAX_VALUE.",
    pitfalls: "All reachable edge weights must be non-negative and representable finite distances must be less than Long.MAX_VALUE, which is reserved for infinity. A negative edge requires another algorithm.",
    question: { title: "Shortest path", prompt: "For 0→1 cost 5, 0→2 cost 1, 2→1 cost 1, find distance 0 to 1.", example: "Output: 2", hint: "Compare direct and two-edge routes." },
    secondQuestion: { title: "Negative edges", prompt: "Is ordinary Dijkstra valid for arbitrary negative edges?", example: "Output: no", hint: "A later negative edge can improve a processed distance." },
    links: [{ title: "Network Delay Time", difficulty: "Medium", url: "https://leetcode.com/problems/network-delay-time/" }]
  },
  "w16-lesson-11": {
    overview: "Bellman–Ford finds shortest paths from one source even with negative edges and can detect reachable negative cycles.",
    concepts: [
      "Relax every directed edge up to V−1 times. A shortest simple path uses at most V−1 edges, so enough passes propagate its distance.",
      "If a reachable edge can still improve a distance on an additional pass, a reachable negative cycle exists.",
      "Time is O(VE) and space O(V). Unreachable vertices must not be used as if their infinity sentinel were a real distance."
    ],
    code: `// One relaxation pass; edges contain {from,to,weight}.
boolean changed = false;
for (int[] edge : edges) {
    int u = edge[0], v = edge[1], w = edge[2];
    if (dist[u] != INF && dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        changed = true;
    }
} // Repeat up to V-1 times, then check for further improvement.`,
    walkthrough: "For 0→1 cost 4, 1→2 cost -2, the shortest distance to 2 is 2. A reachable cycle of total cost -1 can be repeated to reduce a path without bound.",
    pitfalls: "The snippet is one pass, not a complete negative-cycle detector. Choose an infinity sentinel and numeric range that prevent overflow.",
    question: { title: "Negative edge", prompt: "What is the path cost of edges 4 and -2?", example: "Output: 2", hint: "Add the weights." },
    secondQuestion: { title: "Negative cycle", prompt: "Can a reachable negative cycle make shortest distances unbounded below?", example: "Output: yes", hint: "Repeat the cycle." },
    links: [{ title: "Cheapest Flights Within K Stops", difficulty: "Medium", url: "https://leetcode.com/problems/cheapest-flights-within-k-stops/" }]
  },
  "w16-lesson-12": {
    overview: "Floyd–Warshall computes shortest paths between all pairs by gradually allowing more intermediate vertices.",
    concepts: [
      "Let dist[i][j] be the best known distance. For each intermediate k, try dist[i][k]+dist[k][j] for every i,j.",
      "Initialize the diagonal to zero and direct edges to their minimum weights. Guard unreachable entries before addition.",
      "Time is O(V³) and space O(V²). A negative diagonal after processing indicates a negative cycle."
    ],
    code: `for (int k = 0; k < n; k++)
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            if (dist[i][k] != INF && dist[k][j] != INF)
                dist[i][j] = Math.min(dist[i][j], dist[i][k] + dist[k][j]);
// dist is long[][]; finite sums must fit long.`,
    walkthrough: "If 0→1 costs 3 and 1→2 costs 4, allowing intermediate 1 improves 0→2 to 7. A direct edge of cost 5 would remain preferable.",
    pitfalls: "Keep k as the outer loop. Negative cycles make affected shortest paths undefined; avoid overflow when adding finite distances.",
    question: { title: "Via a vertex", prompt: "What is the cost of 0→1→2 with weights 3 and 4?", example: "Output: 7", hint: "Add the two distances." },
    secondQuestion: { title: "Complexity", prompt: "What is the time complexity of three nested loops over V vertices?", example: "Output: O(V³)", hint: "Multiply their sizes." },
    links: [{ title: "Find the City With the Smallest Number of Neighbors at a Threshold Distance", difficulty: "Medium", url: "https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/" }]
  },
  "w16-lesson-13": {
    overview: "A minimum spanning tree (MST) connects all vertices of a weighted undirected connected graph with minimum total edge weight and no cycles.",
    concepts: [
      "A spanning tree on V vertices uses V−1 edges. Multiple MSTs can exist when weights tie.",
      "The cut property says a lightest edge crossing a cut is safe to include in some MST. Prim and Kruskal use this principle differently.",
      "An MST minimises the total weight of the whole tree; it does not necessarily give shortest paths from a chosen source."
    ],
    code: `// Triangle: 0--1 weight 1, 1--2 weight 2, 0--2 weight 4.
int mstWeight = 1 + 2;
System.out.println(mstWeight); // 3`,
    walkthrough: "Choose edges of weights 1 and 2 to connect all three vertices for total 3. Adding the weight-4 edge would create a cycle and is unnecessary.",
    pitfalls: "A disconnected graph has no spanning tree over all vertices; algorithms may instead return a minimum spanning forest.",
    question: { title: "Edge count", prompt: "How many edges does a spanning tree on 5 vertices use?", example: "Output: 4", hint: "A tree has V−1 edges." },
    secondQuestion: { title: "Triangle", prompt: "What is the MST total for triangle edge weights 1,2,4?", example: "Output: 3", hint: "Choose the two lightest edges that connect all vertices." },
    links: [{ title: "Min Cost to Connect All Points", difficulty: "Medium", url: "https://leetcode.com/problems/min-cost-to-connect-all-points/" }]
  },
  "w16-lesson-14": {
    overview: "Prim's algorithm grows a tree from a start vertex; Kruskal's algorithm adds edges in increasing weight order without creating cycles.",
    concepts: [
      "Prim selects a cheapest edge crossing from the current tree to an outside vertex, commonly using a priority queue.",
      "Kruskal sorts all edges, then uses disjoint-set union to check whether their endpoints are already connected.",
      "Both produce an MST for a connected undirected graph. If disconnected, their component-wise output is a spanning forest."
    ],
    code: `// Kruskal selection step; edges sorted by increasing weight.
long weight = 0;
for (int[] edge : edges) { // {u, v, weight}
    if (dsu.union(edge[0], edge[1])) weight += edge[2];
} // dsu.union returns true only for previously separate components`,
    walkthrough: "For triangle weights 1,2,4, Kruskal selects 1 then 2; weight 4 is skipped because it would close a cycle. Prim starting at a vertex similarly adds the cheapest crossing edge.",
    pitfalls: "The snippet requires sorting and a DSU implementation. Check the selected-edge count if the task requires one connected MST.",
    question: { title: "Skip an edge", prompt: "Why does Kruskal skip an edge whose endpoints are already connected?", example: "Output: it would create a cycle", hint: "A path between the endpoints already exists." },
    secondQuestion: { title: "Disconnected graph", prompt: "What does Kruskal produce on a disconnected graph?", example: "Output: a minimum spanning forest", hint: "Components cannot be connected without edges between them." },
    links: [{ title: "Min Cost to Connect All Points", difficulty: "Medium", url: "https://leetcode.com/problems/min-cost-to-connect-all-points/" }]
  },
  "w16-lesson-15": {
    overview: "Disjoint-set union (DSU), also called union-find, maintains groups while efficiently merging them.",
    concepts: [
      "find returns a representative of a set. union joins two different sets and can report whether a merge occurred.",
      "Path compression shortens find paths; union by size or rank keeps trees shallow. Together they give nearly constant amortised time per operation.",
      "DSU is useful for connectivity under additions and Kruskal's algorithm, but does not directly support arbitrary edge deletions."
    ],
    code: `static class DSU {
    int[] parent, size;
    DSU(int n) {
        parent = new int[n]; size = new int[n];
        for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }
    }
    int find(int x) {
        if (parent[x] != x) parent[x] = find(parent[x]);
        return parent[x];
    }
    boolean union(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;
        if (size[a] < size[b]) { int t = a; a = b; b = t; }
        parent[b] = a; size[a] += size[b];
        return true;
    }
}`,
    walkthrough: "Initially {0}, {1}, {2} are separate. union(0,1) merges the first two; find(0)==find(1) is then true. union(0,1) again returns false.",
    pitfalls: "Representatives may change after unions; compare current find results. DSU does not retain the actual graph edges or paths.",
    question: { title: "Merge", prompt: "After union(0,1), are 0 and 1 in the same set?", example: "Output: yes", hint: "Their representatives match." },
    secondQuestion: { title: "Duplicate union", prompt: "What does union return in the example if both elements already share a set?", example: "Output: false", hint: "No merge occurred." },
    links: [{ title: "Number of Provinces", difficulty: "Medium", url: "https://leetcode.com/problems/number-of-provinces/" }]
  },
  "w16-lesson-16": {
    overview: "A bridge is an edge whose removal increases the number of connected components; an articulation point is a vertex with the analogous property.",
    concepts: [
      "A DFS discovery time records when a vertex is first seen. low[u] records the earliest discovery reachable from u's DFS subtree using tree edges and at most one back edge.",
      "For a DFS tree edge u→v, low[v] > discovery[u] means that edge is a bridge. A non-root u is an articulation point if a child v has low[v] ≥ discovery[u].",
      "A DFS root is an articulation point only if it has at least two DFS children. The algorithm takes O(V+E) time."
    ],
    code: `// After DFS returns from child v of u:
low[u] = Math.min(low[u], low[v]);
if (low[v] > discovery[u]) {
    bridges.add(new int[]{u, v});
}`,
    walkthrough: "In 0--1--2, both edges are bridges and vertex 1 is an articulation point. In a triangle, every edge has an alternate route, so none is a bridge.",
    pitfalls: "The snippet is the post-child update, not a complete DFS. For multigraphs, identify the parent edge rather than ignoring all edges to the parent vertex.",
    question: { title: "Bridge", prompt: "Is edge 1--2 a bridge in 0--1--2?", example: "Output: yes", hint: "Removing it isolates 2." },
    secondQuestion: { title: "Cycle", prompt: "Is any edge of a triangle a bridge?", example: "Output: no", hint: "The other two edges provide an alternate path." },
    links: [{ title: "Critical Connections in a Network", difficulty: "Hard", url: "https://leetcode.com/problems/critical-connections-in-a-network/" }]
  },
  "w16-lesson-17": {
    overview: "A strongly connected component (SCC) is a maximal group of directed-graph vertices that can each reach every other.",
    concepts: [
      "Reachability must work in both directions. Vertices connected only by a one-way edge need not be in the same SCC.",
      "Kosaraju's algorithm obtains DFS finish order, reverses all edges, then explores in decreasing finish order to collect SCCs.",
      "Tarjan's algorithm uses discovery indices, low links and a stack. Both run in O(V+E) time."
    ],
    code: `// Edges 0->1, 1->0, 1->2.
int[][] components = {{0, 1}, {2}};
System.out.println(components.length); // 2`,
    walkthrough: "Vertices 0 and 1 reach one another and form one SCC. Vertex 2 can be reached from them but has no route back, so it forms a separate SCC.",
    pitfalls: "Do not confuse SCCs with undirected connected components. DFS discovery order alone is not enough for Kosaraju; use finish order.",
    question: { title: "SCCs", prompt: "For 0→1, 1→0 and 1→2, list the SCCs.", example: "Output: {0,1}, {2}", hint: "Every pair within an SCC must reach each other." },
    secondQuestion: { title: "One-way edge", prompt: "Are 0 and 1 strongly connected if the only edge is 0→1?", example: "Output: no", hint: "1 cannot reach 0." },
    links: []
  },
  "w16-lesson-18": {
    overview: "A grid can be treated as an implicit graph, and multi-source BFS starts from all sources simultaneously.",
    concepts: [
      "Each valid cell is a vertex; allowed neighbouring moves are edges. Check bounds and obstacles before visiting neighbours.",
      "Enqueue every source with distance zero. The first visit to a cell gives its shortest unweighted distance from any source.",
      "For an R×C grid, time and space are O(RC). The same pattern models simultaneous spread, such as rotting oranges."
    ],
    code: `// Grid values: 1 = source, 0 = open cell, -1 = obstacle.
// Returns -1 for obstacles and cells unreachable from any source.
static int[][] nearestSource(int[][] grid) {
    int rows = grid.length;
    if (rows == 0) return new int[0][0];
    int cols = grid[0].length;
    int[][] dist = new int[rows][cols];
    java.util.Queue<int[]> queue = new java.util.ArrayDeque<>();
    for (int r = 0; r < rows; r++) {
        if (grid[r].length != cols) throw new IllegalArgumentException("ragged grid");
        java.util.Arrays.fill(dist[r], -1);
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] < -1 || grid[r][c] > 1)
                throw new IllegalArgumentException("invalid cell");
            if (grid[r][c] == 1) {
                dist[r][c] = 0;
                queue.add(new int[]{r, c});
            }
        }
    }
    int[] dr = {-1, 1, 0, 0}, dc = {0, 0, -1, 1};
    while (!queue.isEmpty()) {
        int[] cell = queue.remove();
        for (int d = 0; d < 4; d++) {
            int r = cell[0] + dr[d], c = cell[1] + dc[d];
            if (r >= 0 && r < rows && c >= 0 && c < cols
                    && grid[r][c] != -1 && dist[r][c] == -1) {
                dist[r][c] = dist[cell[0]][cell[1]] + 1;
                queue.add(new int[]{r, c});
            }
        }
    }
    return dist;
}`,
    walkthrough: "For grid [[1,0,0,1]], both sources enter the queue at distance 0; nearestSource returns [[0,1,1,0]]. The method permits four-direction movement and does not cross obstacles.",
    pitfalls: "The input must be rectangular. Both blocked and unreachable cells receive -1; inspect the original grid if you need to distinguish them.",
    question: { title: "Two sources", prompt: "In [S,.,.,S], what are the nearest-source distances?", example: "Output: [0,1,1,0]", hint: "Measure from the nearer end." },
    secondQuestion: { title: "Bounds", prompt: "Is row -1 valid in a grid indexed from zero?", example: "Output: no", hint: "Rows begin at 0." },
    links: [{ title: "Rotting Oranges", difficulty: "Medium", url: "https://leetcode.com/problems/rotting-oranges/" }]
  },
  "w16-lesson-19": {
    overview: "0–1 BFS solves shortest paths with edge weights 0 or 1 using a deque. DAG shortest paths use topological order and can handle negative edges.",
    concepts: [
      "In 0–1 BFS, an improved vertex goes to the front for a zero-weight edge and to the back for a one-weight edge.",
      "For a DAG, process vertices in topological order and relax outgoing edges once. No cycle means negative weights cannot create negative cycles.",
      "Both run in O(V+E) with appropriate representations. Neither rule directly handles arbitrary weighted cyclic graphs."
    ],
    code: `// 0-1 BFS relaxation for an edge u->v with weight w in {0,1}.
if (dist[u] + w < dist[v]) {
    dist[v] = dist[u] + w;
    if (w == 0) deque.addFirst(v);
    else deque.addLast(v);
}`,
    walkthrough: "For 0→1 cost 1 and 0→2 cost 0, vertex 2 goes to the deque front and is considered before 1. In a DAG, edge 0→1 cost -2 is safe to relax in topological order.",
    pitfalls: "The snippet shows one relaxation; initialize distances, deque and process until empty. Validate that all 0–1 BFS weights are 0 or 1.",
    question: { title: "Deque end", prompt: "Where does an improved vertex go for a zero-weight edge?", example: "Output: front", hint: "It has the same distance as the current vertex." },
    secondQuestion: { title: "DAG weight", prompt: "Can a DAG shortest-path algorithm handle negative edges?", example: "Output: yes", hint: "A DAG has no cycles." },
    links: [{ title: "Minimum Cost to Make at Least One Valid Path in a Grid", difficulty: "Hard", url: "https://leetcode.com/problems/minimum-cost-to-make-at-least-one-valid-path-in-a-grid/" }]
  },
  "w16-lesson-20": {
    overview: "A* searches for a path by prioritising estimated total cost f=g+h, where g is cost so far and h estimates remaining cost.",
    concepts: [
      "An admissible heuristic never overestimates the true remaining cost. A consistent heuristic also obeys h(u)≤cost(u,v)+h(v) for every edge.",
      "On a four-direction grid with unit movement costs, Manhattan distance is admissible when obstacles can only make routes longer.",
      "When h=0, A* behaves like Dijkstra's algorithm. Correct stopping and reopening rules depend on heuristic assumptions."
    ],
    code: `int row = 1, col = 2, goalRow = 4, goalCol = 6;
int h = Math.abs(goalRow - row) + Math.abs(goalCol - col);
System.out.println(h); // 7 unit moves without obstacles`,
    walkthrough: "From (1,2) to (4,6), Manhattan distance is 3+4=7. Obstacles might make the actual route longer, but cannot make it shorter using only unit horizontal and vertical steps.",
    pitfalls: "This code calculates a heuristic, not a full A* search. Manhattan distance is not generally admissible if diagonal moves or cheaper movement are allowed.",
    question: { title: "Heuristic", prompt: "Find Manhattan distance from (0,0) to (2,3).", example: "Output: 5", hint: "Add absolute row and column differences." },
    secondQuestion: { title: "Zero heuristic", prompt: "What familiar algorithm results when A* uses h=0?", example: "Output: Dijkstra's algorithm", hint: "Priority becomes the known path cost." },
    links: [{ title: "Shortest Path in Binary Matrix", difficulty: "Medium", url: "https://leetcode.com/problems/shortest-path-in-binary-matrix/" }]
  }
};

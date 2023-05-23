const { Graph, PriorityQueue } = require('datastructures-js');

// פונקציה לבניית הגרף
function buildGraph(locations, currentLocation) {
  const graph = new Graph();

  // הוסף את המיקום הנוכחי כצומת בגרף
  graph.addNode('current', currentLocation);

  // הוסף את החנויות כצמתים בגרף וחבר אותם למיקום הנוכחי עם משקלים המייצגים את המרחק ביניהם
  for (let i = 0; i < locations.length; i++) {
    graph.addNode(`shop${i + 1}`, locations[i]);
    graph.addEdge('current', `shop${i + 1}`, getDistance(currentLocation, locations[i]));
  }

  return graph;
}

// פונקציה לחישוב מרחק בין שני נקודות
function getDistance(point1, point2) {
  const xDiff = point2.x - point1.x;
  const yDiff = point2.y - point1.y;
  return Math.sqrt(xDiff * xDiff + yDiff * yDiff);
}

// פונקציה לחישוב המסלולים באמצעות אלגוריתם דיקסטרה
function findShortestPaths(graph) {
  const paths = {};

  // הפעל אלגוריתם דיקסטרה עבור כל צומת בגרף
  for (const node of graph.getNodes()) {
    const shortestPath = graph.dijkstra(node.key);

    // שמור את המסלול הקצר ביותר מהמיקום הנוכחי לכל חנות
    for (const targetNode of graph.getNodes()) {
      if (targetNode.key !== node.key) {
        const targetKey = targetNode.key;
        if (!paths[targetKey] || shortestPath[targetKey].cost < paths[targetKey].cost) {
          paths[targetKey] = shortestPath[targetKey];
        }
      }
    }
  }

  return paths;
}

// הנחה: נקודות החנויות והמיקום הנוכחי מוגדרות מראש
const locations = [
  { x: 1, y: 2 },
  { x: 3, y: 4 },
  { x: 5, y: 6 },
];
const currentLocation = { x: 0, y: 0 };

// בנה את הגרף
const graph = buildGraph(locations, currentLocation);

// מצא את המסלולים הקצרים ביותר
const paths = findShortestPaths(graph);

// הדפס את המסלולים
for (const key in paths) {
  console.log(`Shortest path to shop ${key}:`, paths[key].path);
  console.log('Cost:', paths[key].cost);
  console.log('--------------------------');
}
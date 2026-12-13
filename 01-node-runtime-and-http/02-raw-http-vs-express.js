import http from "http";

const PORT = 8000;

// Proves Node.js runs outside the browser (no window or document)
console.log("Node.js Version:", process.version);
console.log("Operating System:", process.platform);

const server = http.createServer((req, res) => {
  // Manual URL & HTTP method branching — does not scale for real APIs
  if (req.url === "/api/health" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        status: "ok",
        runtime: "Raw Node.js http module",
        timestamp: new Date().toISOString(),
      }),
    );
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Route not found in raw Node server" }));
});

server.listen(PORT, () => {
  console.log(`[Demo 1] Raw Node server listening at http://localhost:${PORT}`);
});

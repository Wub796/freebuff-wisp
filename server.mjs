import http from "node:http";
import { server as wisp } from "@mercuryworkshop/wisp-js/server";

const PORT = Number.parseInt(process.env.PORT ?? "3000", 10);
const HOST = "0.0.0.0";

// The frontend is built to connect to wss://api.freebuff.is-a.dev/ (path "/").
// wisp-js routes any WebSocket path that ends in "/" as a Wisp connection.
wisp.options.wisp_version = 2;
wisp.options.stream_limit_per_host = 32;
wisp.options.stream_limit_total = 512;

const server = http.createServer((req, res) => {
  // Render uses this endpoint for the HTTP health check.
  if (req.url === "/health") {
    res.writeHead(200, { "content-type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ status: "ok" }));
    return;
  }

  res.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
  res.end("freebuff wisp server is running\n");
});

server.on("upgrade", (req, socket, head) => {
  const pathname = new URL(req.url ?? "/", "http://localhost").pathname;
  if (!pathname.endsWith("/")) {
    socket.destroy();
    return;
  }
  wisp.routeRequest(req, socket, head);
});

server.listen(PORT, HOST, () => {
  console.log(`wisp server listening on ${HOST}:${PORT}`);
});

function shutdown() {
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(1), 5000).unref();
}

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);

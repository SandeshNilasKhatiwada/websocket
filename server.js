import http from "node:http";
import { WebSocketServer } from "ws";
import fs from "node:fs/promises";
import path from "node:path";
const port = 8080;

const httpServer = http.createServer(async function (req, res) {
  const indexPath = await fs.readFile(path.resolve("index.html"), "utf-8");
  res.setHeader("Content-Type", "text/html");
  return res.end(indexPath);
});

//whenever the user want to upgrade the connection to a websocket connection, this will handle it here
const wsServer = new WebSocketServer({ server: httpServer });

wsServer.on("connection", function (websocket) {
  console.log("WebSocket connection established...");

  websocket.on("message", function (data) {
    console.log(`Received message: `, data.toString());
    wsServer.clients.forEach(function (client) {
      client.send(data.toString());
    });
  });
});
httpServer.listen(port, function () {
  console.log(`Server is listening on port ${port}`);
});

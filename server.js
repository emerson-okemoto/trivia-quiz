const express = require("express");
const http = require("http");
const path = require("path");
const WebSocket = require("ws");

const gameLogic = require("./gameLogic");

const PORT = 3000;
const PUBLIC_FOLDER = path.join(__dirname, "public");

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.WebSocketServer({ server: server });

app.use(express.static(PUBLIC_FOLDER));

wss.on("connection", function (socket) {
    gameLogic.handleConnection(socket);
});

server.listen(PORT, function () {
    console.log("Servidor rodando em http://localhost:" + PORT);
});
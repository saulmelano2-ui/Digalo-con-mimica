const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const path = require("path");

const { setupGameSocket } = require("./socket/gameSocket");

const app = express();
const server = http.createServer(app);

const PORT = process.env.PORT || 3001;

// ─── CORS ────────────────────────────────────────────────────────────────────
app.use(cors({ origin: "*" }));
app.use(express.json());

// ─── SOCKET.IO ───────────────────────────────────────────────────────────────
const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST"] },
});

setupGameSocket(io);

// ─── SERVIR FRONTEND ESTÁTICO (PRODUCCIÓN) ────────────────────────────────────
const clientBuildPath = path.join(__dirname, "../client/dist");
app.use(express.static(clientBuildPath));

// Cualquier ruta que no sea /api devuelve el index.html del cliente
app.get("*", (req, res) => {
  res.sendFile(path.join(clientBuildPath, "index.html"));
});

// ─── INICIAR SERVIDOR ─────────────────────────────────────────────────────────
server.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
});

import React, { useState } from "react";

export default function Home({ onJoin }) {
  const [username, setUsername] = useState("");
  const [roomId, setRoomId] = useState("");

  // Genera un código de sala random de 4 letras mayúsculas
  function generateRoomId() {
    return Math.random().toString(36).substring(2, 6).toUpperCase();
  }

  function handleCreate() {
    if (!username.trim()) return alert("Ingresá tu nombre.");
    const newRoom = generateRoomId();
    onJoin(username.trim(), newRoom);
  }

  function handleJoin() {
    if (!username.trim()) return alert("Ingresá tu nombre.");
    if (!roomId.trim()) return alert("Ingresá el código de sala.");
    onJoin(username.trim(), roomId.trim().toUpperCase());
  }

  return (
    <div style={s.container}>
      <h1 style={s.title}>🎬 Mímica de Películas</h1>
      <p style={s.subtitle}>¡Actuá sin hablar, tu equipo adivina!</p>

      <div style={s.card}>
        <label style={s.label}>Tu nombre</label>
        <input
          style={s.input}
          placeholder="Ej: Juan"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          maxLength={20}
        />

        <button style={s.btnPrimary} onClick={handleCreate}>
          🎲 Crear sala nueva
        </button>

        <div style={s.divider}>— o unite a una sala existente —</div>

        <label style={s.label}>Código de sala</label>
        <input
          style={s.input}
          placeholder="Ej: AB3X"
          value={roomId}
          onChange={(e) => setRoomId(e.target.value)}
          maxLength={6}
        />

        <button style={s.btnSecondary} onClick={handleJoin}>
          🚪 Unirse a sala
        </button>
      </div>
    </div>
  );
}

const s = {
  container: { textAlign: "center", paddingTop: 40 },
  title: { fontSize: 32, marginBottom: 8, color: "#f9c74f" },
  subtitle: { color: "#aaa", marginBottom: 32, fontSize: 16 },
  card: {
    background: "#1a1a2e",
    borderRadius: 16,
    padding: 28,
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  label: { textAlign: "left", fontSize: 14, color: "#ccc" },
  input: {
    padding: "12px 16px",
    borderRadius: 8,
    border: "1px solid #333",
    background: "#0f0f1a",
    color: "#fff",
    fontSize: 16,
  },
  btnPrimary: {
    padding: "14px",
    borderRadius: 10,
    border: "none",
    background: "#f9c74f",
    color: "#0f0f1a",
    fontWeight: "bold",
    fontSize: 16,
    cursor: "pointer",
    marginTop: 4,
  },
  btnSecondary: {
    padding: "14px",
    borderRadius: 10,
    border: "2px solid #f9c74f",
    background: "transparent",
    color: "#f9c74f",
    fontWeight: "bold",
    fontSize: 16,
    cursor: "pointer",
  },
  divider: { color: "#555", fontSize: 13, margin: "4px 0" },
};

import React from "react";
import Scoreboard from "./Scoreboard";

export default function Lobby({ gameState, mySocketId, onStart }) {
  const { players, teams, scores } = gameState;
  const canStart = players.length >= 2;

  return (
    <div>
      <h2 style={s.title}>Sala de espera</h2>
      <p style={s.hint}>Compartí el código de sala con tus amigos 👆</p>

      {/* Equipos */}
      <div style={s.teamsRow}>
        <TeamBox label="Equipo A 🔵" members={teams.A} color="#4361ee" />
        <TeamBox label="Equipo B 🔴" members={teams.B} color="#e63946" />
      </div>

      <Scoreboard scores={scores} />

      {/* Lista de jugadores conectados */}
      <div style={s.playerList}>
        <p style={s.playersTitle}>Jugadores conectados ({players.length}):</p>
        {players.map((p) => (
          <div key={p.id} style={s.playerItem}>
            {p.username}
            {p.id === mySocketId && <span style={s.youBadge}> (vos)</span>}
            <span style={{ ...s.teamBadge, background: p.team === "A" ? "#4361ee" : "#e63946" }}>
              Equipo {p.team}
            </span>
          </div>
        ))}
      </div>

      <button
        style={{ ...s.startBtn, opacity: canStart ? 1 : 0.5 }}
        onClick={canStart ? onStart : undefined}
        disabled={!canStart}
      >
        {canStart ? "🎬 ¡Iniciar partida!" : "Esperando más jugadores..."}
      </button>
    </div>
  );
}

function TeamBox({ label, members, color }) {
  return (
    <div style={{ ...styles.teamBox, borderColor: color }}>
      <p style={{ ...styles.teamLabel, color }}>{label}</p>
      {members.length === 0 ? (
        <p style={styles.empty}>Sin jugadores</p>
      ) : (
        members.map((name, i) => (
          <p key={i} style={styles.member}>{name}</p>
        ))
      )}
    </div>
  );
}

const s = {
  title: { fontSize: 24, marginBottom: 6, textAlign: "center" },
  hint: { textAlign: "center", color: "#888", marginBottom: 20, fontSize: 14 },
  teamsRow: { display: "flex", gap: 12, marginBottom: 16 },
  playerList: { background: "#1a1a2e", borderRadius: 12, padding: 16, marginBottom: 20 },
  playersTitle: { fontSize: 14, color: "#888", marginBottom: 10 },
  playerItem: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "6px 0",
    fontSize: 16,
    borderBottom: "1px solid #2a2a3e",
  },
  youBadge: { fontSize: 12, color: "#f9c74f" },
  teamBadge: {
    marginLeft: "auto",
    fontSize: 12,
    padding: "2px 8px",
    borderRadius: 20,
    color: "#fff",
  },
  startBtn: {
    width: "100%",
    padding: 16,
    borderRadius: 12,
    border: "none",
    background: "#f9c74f",
    color: "#0f0f1a",
    fontSize: 18,
    fontWeight: "bold",
    cursor: "pointer",
  },
};

const styles = {
  teamBox: {
    flex: 1,
    background: "#1a1a2e",
    borderRadius: 12,
    padding: 14,
    border: "2px solid",
  },
  teamLabel: { fontWeight: "bold", marginBottom: 8, fontSize: 15 },
  empty: { color: "#555", fontSize: 13 },
  member: { fontSize: 15, padding: "3px 0" },
};

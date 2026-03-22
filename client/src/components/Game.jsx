import React from "react";
import Timer from "./Timer";
import Scoreboard from "./Scoreboard";

export default function Game({
  gameState,
  currentMovie,
  isActor,
  mySocketId,
  onCorrectGuess,
  onNextTurn,
}) {
  const { currentActor, scores, teams } = gameState;

  return (
    <div>
      <Scoreboard scores={scores} />

      {/* Equipos en juego */}
      <div style={s.teamsRow}>
        <MiniTeam label="Equipo A 🔵" members={teams.A} color="#4361ee" />
        <MiniTeam label="Equipo B 🔴" members={teams.B} color="#e63946" />
      </div>

      {/* Turno actual */}
      <div style={s.turnCard}>
        <p style={s.turnLabel}>🎭 Le toca actuar a:</p>
        <p style={s.actorName}>{currentActor?.name}</p>

        {/* Timer: key cambia con cada actor para reiniciarlo */}
        <Timer key={currentActor?.id + currentActor?.name} onTimeUp={onNextTurn} />

        {/* Si soy el actor: veo la película */}
        {isActor && currentMovie ? (
          <div style={s.movieBox}>
            <p style={s.movieLabel}>🎬 Tu película es:</p>
            <p style={s.movieTitle}>{currentMovie}</p>
            <p style={s.movieHint}>¡Actuala sin decir nada!</p>
          </div>
        ) : (
          <div style={s.waitingBox}>
            <p style={s.waitingText}>🕵️ Adiviná qué película está actuando...</p>
          </div>
        )}

        {/* Botones de acción */}
        <div style={s.btnRow}>
          <button style={s.correctBtn} onClick={onCorrectGuess}>
            ✅ ¡Adivinaron!
          </button>
          <button style={s.skipBtn} onClick={onNextTurn}>
            ⏭ Saltar
          </button>
        </div>
      </div>
    </div>
  );
}

function MiniTeam({ label, members, color }) {
  return (
    <div style={{ ...mt.box, borderColor: color }}>
      <p style={{ ...mt.label, color }}>{label}</p>
      {members.map((m, i) => <p key={i} style={mt.member}>{m}</p>)}
    </div>
  );
}

const s = {
  teamsRow: { display: "flex", gap: 10, marginBottom: 16 },
  turnCard: {
    background: "#1a1a2e",
    borderRadius: 16,
    padding: 24,
    textAlign: "center",
  },
  turnLabel: { color: "#888", fontSize: 14, marginBottom: 4 },
  actorName: { fontSize: 26, fontWeight: "bold", color: "#f9c74f", marginBottom: 16 },
  movieBox: {
    background: "#0f0f1a",
    borderRadius: 12,
    padding: 20,
    margin: "16px 0",
    border: "2px solid #f9c74f",
  },
  movieLabel: { color: "#aaa", fontSize: 14, marginBottom: 6 },
  movieTitle: { fontSize: 28, fontWeight: "bold", color: "#f9c74f" },
  movieHint: { color: "#888", fontSize: 13, marginTop: 8 },
  waitingBox: {
    background: "#0f0f1a",
    borderRadius: 12,
    padding: 20,
    margin: "16px 0",
  },
  waitingText: { color: "#aaa", fontSize: 16 },
  btnRow: { display: "flex", gap: 10, marginTop: 16 },
  correctBtn: {
    flex: 1,
    padding: 14,
    borderRadius: 10,
    border: "none",
    background: "#2dc653",
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    cursor: "pointer",
  },
  skipBtn: {
    flex: 1,
    padding: 14,
    borderRadius: 10,
    border: "2px solid #555",
    background: "transparent",
    color: "#aaa",
    fontSize: 16,
    cursor: "pointer",
  },
};

const mt = {
  box: {
    flex: 1,
    background: "#0f0f1a",
    borderRadius: 10,
    padding: 10,
    border: "2px solid",
    textAlign: "center",
  },
  label: { fontWeight: "bold", fontSize: 13, marginBottom: 4 },
  member: { fontSize: 13, color: "#ccc" },
};

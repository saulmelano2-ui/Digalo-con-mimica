import React from "react";

export default function Scoreboard({ scores }) {
  return (
    <div style={s.row}>
      <div style={{ ...s.team, background: "#4361ee" }}>
        <span style={s.label}>Equipo A</span>
        <span style={s.score}>{scores?.A ?? 0}</span>
      </div>
      <span style={s.vs}>VS</span>
      <div style={{ ...s.team, background: "#e63946" }}>
        <span style={s.score}>{scores?.B ?? 0}</span>
        <span style={s.label}>Equipo B</span>
      </div>
    </div>
  );
}

const s = {
  row: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    marginBottom: 16,
  },
  team: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "10px 20px",
    borderRadius: 12,
    flex: 1,
    justifyContent: "space-between",
  },
  label: { fontSize: 14, color: "rgba(255,255,255,0.8)" },
  score: { fontSize: 32, fontWeight: "bold", color: "#fff" },
  vs: { fontSize: 16, color: "#555", fontWeight: "bold" },
};

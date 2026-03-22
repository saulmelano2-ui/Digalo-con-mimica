import React, { useEffect, useState } from "react";
import socket from "../socket";
import Lobby from "../components/Lobby";
import Game from "../components/Game";

export default function Room({ username, roomId, onLeave }) {
  const [gameState, setGameState] = useState(null);
  const [currentMovie, setCurrentMovie] = useState(null);
  const [isActor, setIsActor] = useState(false);

  useEffect(() => {
    // Conectar y unirse a la sala
    socket.connect();
    socket.emit("join_room", { roomId, username });

    // Recibir actualizaciones del estado del juego
    socket.on("game_state", (state) => {
      setGameState(state);
      setCurrentMovie(state.currentMovie);
      setIsActor(state.isActor);
    });

    socket.on("error_msg", (msg) => alert(msg));

    return () => {
      socket.off("game_state");
      socket.off("error_msg");
      socket.disconnect();
    };
  }, [roomId, username]);

  function handleStartGame() {
    socket.emit("start_game", { roomId });
  }

  function handleCorrectGuess() {
    socket.emit("correct_guess", { roomId });
  }

  function handleNextTurn() {
    socket.emit("next_turn", { roomId });
  }

  if (!gameState) {
    return <p style={{ textAlign: "center", marginTop: 60, color: "#aaa" }}>Conectando...</p>;
  }

  return (
    <div>
      {/* Encabezado con código de sala */}
      <div style={s.header}>
        <span style={s.roomCode}>Sala: <strong>{roomId}</strong></span>
        <button style={s.leaveBtn} onClick={onLeave}>Salir</button>
      </div>

      {!gameState.started ? (
        <Lobby
          gameState={gameState}
          mySocketId={socket.id}
          onStart={handleStartGame}
        />
      ) : (
        <Game
          gameState={gameState}
          currentMovie={currentMovie}
          isActor={isActor}
          mySocketId={socket.id}
          onCorrectGuess={handleCorrectGuess}
          onNextTurn={handleNextTurn}
        />
      )}
    </div>
  );
}

const s = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    padding: "10px 0",
    borderBottom: "1px solid #333",
  },
  roomCode: { fontSize: 18, color: "#f9c74f" },
  leaveBtn: {
    background: "transparent",
    border: "1px solid #555",
    color: "#aaa",
    padding: "6px 12px",
    borderRadius: 6,
    cursor: "pointer",
    fontSize: 13,
  },
};

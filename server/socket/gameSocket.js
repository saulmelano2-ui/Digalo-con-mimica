const {
  getRoom,
  addPlayer,
  removePlayer,
  getCurrentActor,
} = require("../rooms/roomManager");
const { getRandomMovie } = require("../data/movies");

function setupGameSocket(io) {
  io.on("connection", (socket) => {
    console.log(`🔌 Conectado: ${socket.id}`);

    // ─── UNIRSE A UNA SALA ───────────────────────────────────────────
    socket.on("join_room", ({ roomId, username }) => {
      if (!roomId || !username) return;

      socket.join(roomId);
      socket.data.roomId = roomId;
      socket.data.username = username;

      const room = addPlayer(roomId, socket.id, username);

      // Emitir estado actualizado a toda la sala
      io.to(roomId).emit("game_state", buildState(room));
      console.log(`👤 ${username} se unió a sala ${roomId}`);
    });

    // ─── INICIAR PARTIDA ─────────────────────────────────────────────
    socket.on("start_game", ({ roomId }) => {
      const room = getRoom(roomId);
      if (!room || room.players.length < 2) {
        socket.emit("error_msg", "Se necesitan al menos 2 jugadores para iniciar.");
        return;
      }

      room.started = true;
      room.turnIndex = 0;
      room.scores = { A: 0, B: 0 };
      room.usedMovies = [];

      startTurn(io, roomId, room);
    });

    // ─── ADIVINÓ CORRECTAMENTE ───────────────────────────────────────
    socket.on("correct_guess", ({ roomId }) => {
      const room = getRoom(roomId);
      if (!room || !room.started) return;

      const actor = getCurrentActor(room);
      if (!actor) return;

      // Sumar punto al equipo del actor
      room.scores[actor.team] += 1;

      // Avanzar al siguiente turno
      room.turnIndex += 1;
      startTurn(io, roomId, room);
    });

    // ─── SIGUIENTE TURNO (tiempo agotado) ────────────────────────────
    socket.on("next_turn", ({ roomId }) => {
      const room = getRoom(roomId);
      if (!room || !room.started) return;

      room.turnIndex += 1;
      startTurn(io, roomId, room);
    });

    // ─── DESCONEXIÓN ─────────────────────────────────────────────────
    socket.on("disconnect", () => {
      const { roomId } = socket.data;
      if (!roomId) return;

      const room = removePlayer(roomId, socket.id);
      if (room) {
        io.to(roomId).emit("game_state", buildState(room));
      }
      console.log(`❌ Desconectado: ${socket.id}`);
    });
  });
}

// Inicia un turno: elige película y emite estado
function startTurn(io, roomId, room) {
  const actor = getCurrentActor(room);
  if (!actor) return;

  const movie = getRandomMovie(room.usedMovies);
  room.usedMovies.push(movie);
  room.currentTurn = { playerId: actor.id, playerName: actor.username, movie };

  const state = buildState(room);

  // Emitir a cada jugador: el actor ve la película, los demás no
  room.players.forEach((player) => {
    const isActor = player.id === actor.id;
    io.to(player.id).emit("game_state", {
      ...state,
      currentMovie: isActor ? movie : null,
      isActor,
    });
  });

  console.log(`🎬 Turno: ${actor.username} actúa "${movie}" en sala ${roomId}`);
}

// Construye el estado público del juego (sin película)
function buildState(room) {
  return {
    players: room.players.map((p) => ({ id: p.id, username: p.username, team: p.team })),
    teams: {
      A: room.teams.A.map((p) => p.username),
      B: room.teams.B.map((p) => p.username),
    },
    started: room.started,
    scores: room.scores,
    currentActor: room.currentTurn
      ? { id: room.currentTurn.playerId, name: room.currentTurn.playerName }
      : null,
    currentMovie: null,
    isActor: false,
  };
}

module.exports = { setupGameSocket };

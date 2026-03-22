// Gestión de salas en memoria
const rooms = {};

// Crea una nueva sala
function createRoom(roomId) {
  rooms[roomId] = {
    players: [],       // { id, username, team }
    teams: { A: [], B: [] },
    started: false,
    currentTurn: null, // { playerId, movie }
    turnIndex: 0,      // índice dentro de la lista de turnos
    scores: { A: 0, B: 0 },
    usedMovies: [],
  };
  return rooms[roomId];
}

// Obtiene una sala existente
function getRoom(roomId) {
  return rooms[roomId] || null;
}

// Agrega un jugador a la sala y le asigna equipo alternando
function addPlayer(roomId, socketId, username) {
  const room = getRoom(roomId) || createRoom(roomId);

  // Evitar duplicados por reconexión
  const existing = room.players.find((p) => p.id === socketId);
  if (existing) return room;

  // Equipo alternado
  const team = room.players.length % 2 === 0 ? "A" : "B";

  const player = { id: socketId, username, team };
  room.players.push(player);
  room.teams[team].push(player);

  return room;
}

// Elimina un jugador de la sala
function removePlayer(roomId, socketId) {
  const room = getRoom(roomId);
  if (!room) return null;

  room.players = room.players.filter((p) => p.id !== socketId);
  room.teams.A = room.teams.A.filter((p) => p.id !== socketId);
  room.teams.B = room.teams.B.filter((p) => p.id !== socketId);

  // Si no quedan jugadores, eliminar la sala
  if (room.players.length === 0) {
    delete rooms[roomId];
    return null;
  }

  return room;
}

// Devuelve el jugador cuyo turno es actuar
function getCurrentActor(room) {
  if (!room || room.players.length === 0) return null;
  const idx = room.turnIndex % room.players.length;
  return room.players[idx];
}

module.exports = { createRoom, getRoom, addPlayer, removePlayer, getCurrentActor };

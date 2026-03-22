import { io } from "socket.io-client";

// En producción, el frontend y backend están en el mismo dominio.
// En desarrollo, Vite proxy redirige a localhost:3001.
const URL = import.meta.env.PROD ? window.location.origin : "http://localhost:3001";

const socket = io(URL, {
  autoConnect: false, // Conectamos manualmente al unirse
});

export default socket;

# 🎬 Mímica de Películas

Juego multijugador en tiempo real donde un jugador actúa una película y su equipo debe adivinarla.

## 📋 Requisitos

- Node.js 18+
- npm

---

## 🚀 Instalación y ejecución local

### 1. Clonar el repositorio

```bash
git clone https://github.com/TU_USUARIO/movie-mimic-game.git
cd movie-mimic-game
```

### 2. Instalar dependencias del servidor

```bash
cd server
npm install
```

### 3. Instalar dependencias del cliente

```bash
cd ../client
npm install
```

### 4. Ejecutar en desarrollo (dos terminales)

**Terminal 1 – Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 – Frontend:**
```bash
cd client
npm run dev
```

El cliente corre en `http://localhost:5173` y se conecta al backend en `http://localhost:3001`.

---

## 🏗️ Build para producción (local)

```bash
cd client
npm run build
cd ../server
npm start
```

El backend sirve el frontend estático desde `client/dist` en `http://localhost:3001`.

---

## ☁️ Deploy en Render

1. Subí el proyecto a GitHub
2. Entrá a [render.com](https://render.com) y creá una cuenta gratuita
3. Hacé click en **New → Web Service**
4. Conectá tu repositorio de GitHub
5. Render detecta el `render.yaml` automáticamente

   O configurá manualmente:
   | Campo | Valor |
   |---|---|
   | Root Directory | `server` |
   | Build Command | `cd ../client && npm install && npm run build && cd ../server && npm install` |
   | Start Command | `npm start` |

6. Deploy → ¡Listo! No se necesitan variables de entorno adicionales.

---

## 🎮 Cómo jugar

1. Un jugador crea una sala (se genera un código automático de 4 letras)
2. Comparte el código con los demás jugadores
3. Todos se unen con su nombre y el código
4. Los jugadores se asignan automáticamente al Equipo A o B
5. Cualquiera presiona **🎬 ¡Iniciar partida!**
6. Cada turno, un jugador ve la película en secreto y debe actuarla
7. Los demás ven: *"Adiviná qué película está actuando..."*
8. Si el equipo adivina → alguien presiona ✅ y suman un punto
9. Si el tiempo se agota → se presiona ⏭ y pasa al siguiente turno
10. ¡Gana el equipo con más puntos!

---

## 📁 Estructura del proyecto

```
movie-mimic-game/
├── client/                  # Frontend React + Vite
│   ├── src/
│   │   ├── components/
│   │   │   ├── Lobby.jsx    # Sala de espera
│   │   │   ├── Game.jsx     # Pantalla de juego
│   │   │   ├── Timer.jsx    # Contador regresivo
│   │   │   └── Scoreboard.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx     # Pantalla de inicio
│   │   │   └── Room.jsx     # Orquestador de sala
│   │   ├── socket.js        # Conexión Socket.io
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
│
├── server/                  # Backend Node.js + Express + Socket.io
│   ├── data/
│   │   └── movies.js        # Lista de 40 películas
│   ├── rooms/
│   │   └── roomManager.js   # Gestión de salas en memoria
│   ├── socket/
│   │   └── gameSocket.js    # Eventos del juego
│   ├── index.js
│   └── package.json
│
├── render.yaml              # Config de deploy
└── README.md
```

---

## 🔌 Eventos Socket.io

| Evento | Dirección | Descripción |
|---|---|---|
| `join_room` | Cliente → Servidor | Unirse a una sala |
| `start_game` | Cliente → Servidor | Iniciar la partida |
| `correct_guess` | Cliente → Servidor | El equipo adivinó |
| `next_turn` | Cliente → Servidor | Pasar al siguiente turno |
| `game_state` | Servidor → Cliente | Estado actualizado del juego |

---

## ⚙️ Variables de entorno

No se requieren variables de entorno. El puerto se toma de `process.env.PORT` (Render lo inyecta automáticamente) o usa `3001` por defecto.

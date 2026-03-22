import React, { useState } from "react";
import Home from "./pages/Home";
import Room from "./pages/Room";

export default function App() {
  // 'home' | 'room'
  const [page, setPage] = useState("home");
  const [playerInfo, setPlayerInfo] = useState({ username: "", roomId: "" });

  function handleJoin(username, roomId) {
    setPlayerInfo({ username, roomId });
    setPage("room");
  }

  return (
    <div style={styles.app}>
      {page === "home" && <Home onJoin={handleJoin} />}
      {page === "room" && (
        <Room
          username={playerInfo.username}
          roomId={playerInfo.roomId}
          onLeave={() => setPage("home")}
        />
      )}
    </div>
  );
}

const styles = {
  app: {
    maxWidth: 600,
    margin: "0 auto",
    padding: "20px 16px",
    minHeight: "100vh",
  },
};

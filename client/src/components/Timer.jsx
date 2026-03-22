import React, { useState, useEffect, useRef } from "react";

const TOTAL = 60;

export default function Timer({ onTimeUp }) {
  const [seconds, setSeconds] = useState(TOTAL);
  const intervalRef = useRef(null);

  useEffect(() => {
    // Al montar (o cuando cambia el key), arranca el timer desde 60
    setSeconds(TOTAL);

    intervalRef.current = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          onTimeUp && onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const pct = seconds / TOTAL;
  const color = pct > 0.5 ? "#2dc653" : pct > 0.25 ? "#f9c74f" : "#e63946";

  return (
    <div style={s.wrapper}>
      {/* Barra de progreso */}
      <div style={s.barBg}>
        <div style={{ ...s.barFill, width: `${pct * 100}%`, background: color }} />
      </div>
      <p style={{ ...s.number, color }}>{seconds}s</p>
    </div>
  );
}

const s = {
  wrapper: { marginBottom: 8 },
  barBg: {
    background: "#0f0f1a",
    borderRadius: 8,
    height: 12,
    overflow: "hidden",
    marginBottom: 4,
  },
  barFill: {
    height: "100%",
    borderRadius: 8,
    transition: "width 0.9s linear, background 0.5s",
  },
  number: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
  },
};

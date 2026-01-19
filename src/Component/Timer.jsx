import React, { useEffect, useRef, useState } from "react";

export default function Stopwatch() {
  const [time, setTime] = useState(0); // time in milliseconds
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTime(prev => prev + 10); // +10 ms
      }, 10);
    }

    return () => clearInterval(intervalRef.current);
  }, [running]);

  // ---- MATH CALCULATIONS ----
  const milliseconds = time % 1000;
  const seconds = Math.floor(time / 1000) % 60;
  const minutes = Math.floor(time / (1000 * 60)) % 60;
  const hours = Math.floor(time / (1000 * 60 * 60));

  // ---- FORMAT USING padStart ----
  const formatNumber = n => String(n).padStart(2, "0");
  const formatMs = ms => String(Math.floor(ms / 10)).padStart(2, "0");

  return (
    <div>
      <h2>
        {formatNumber(hours)}:
        {formatNumber(minutes)}:
        {formatNumber(seconds)}:
        {formatMs(milliseconds)}
      </h2>

      <button onClick={() => setRunning(true)}>Start</button>
      <button onClick={() => setRunning(false)}>Pause</button>
      <button onClick={() => { setRunning(false); setTime(0); }}>
        Reset
      </button>
    </div>
  );
}

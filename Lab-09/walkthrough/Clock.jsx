import { useState, useEffect } from "react";

export default function Clock() {
  const [time, setTime] = useState(new Date());
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, [isRunning]);

  const hours = time.getHours();
  let greeting = "Good evening";
  if (hours < 12) {
    greeting = "Good morning";
  } else if (hours < 18) {
    greeting = "Good afternoon";
  }

  return (
    <div className="clock-container" style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>{greeting}</h2>
      <p>Current time: {time.toLocaleTimeString()}</p>
      <button onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? "Stop" : "Start"}
      </button>
    </div>
  );
}

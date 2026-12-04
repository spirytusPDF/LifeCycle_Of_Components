import { useState } from "react";
import { useEffect } from "react";

export default function Timer() {
  const [timer, setTimer] = useState(0);
  const [isRunning, setRunning] = useState(false);
  const [isVisible, setVisible] = useState(true);

  useEffect(() => {
    let intervalId = null;
    if (isRunning) {
      intervalId = setInterval(() => {
        setTimer((prevSeconds) => prevSeconds + 1);
      }, 1000);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isRunning]);

  const handleStart = () => {
    if (!isRunning) {
      setRunning(true);
    }
  };
  const handlePause = () => {
    setRunning(false);
  };
  const handleReset = () => {
    setRunning(false);
    setTimer(0);
  };
  const toggleVisibility = () => {
    setVisible((prev) => !prev);
  };

  return (
    <div
      style={{
        textAlign: "center",
        fontFamily: "sans-serif",
        marginTop: "20px",
      }}
    >
      <button onClick={toggleVisibility} style={{ marginBottom: "15px" }}>
        {isVisible ? "Hide" : "Show"}
      </button>

      {isVisible && (
        <div>
          <h1 style={{ fontSize: "48px", margin: "10px 0" }}>
            {timer}s
          </h1>

          <div
            style={{ display: "flex", gap: "10px", justifyContent: "center" }}
          >
            <button onClick={handleStart} disabled={isRunning}>
              Start
            </button>
            <button onClick={handlePause} disabled={!isRunning}>
              Pause
            </button>
            <button onClick={handleReset}>Reset</button>
          </div>
        </div>
      )}
    </div>
  );
}

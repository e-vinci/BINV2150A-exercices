import { useEffect, useState } from "react";
import { formatTime } from "../utils/formatTime";

const Stopwatch = () => {
  const [tenths, setTenths] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);

  useEffect(() => {
    if (!isRunning) return;
    const intervalId = setInterval(() => {
      setTenths((prev) => prev + 1);
    }, 100);
    return () => clearInterval(intervalId);
  }, [isRunning]);

  const handleLap = () => setLaps((prev) => [...prev, tenths]);

  const handleReset = () => {
    setIsRunning(false);
    setTenths(0);
    setLaps([]);
  };

  return (
    <section>
      <h2>Chronomètre</h2>
      <p>{formatTime(tenths)}</p>
      <button onClick={() => setIsRunning(true)} disabled={isRunning}>Démarrer</button>
      <button onClick={() => setIsRunning(false)} disabled={!isRunning}>Pause</button>
      <button onClick={handleLap} disabled={!isRunning}>Tour</button>
      <button onClick={handleReset}>Remise à zéro</button>

      <ol>
        {laps.map((lap, index) => (
          <li key={index}>{formatTime(lap)}</li>
        ))}
      </ol>
    </section>
  );
};

export default Stopwatch;
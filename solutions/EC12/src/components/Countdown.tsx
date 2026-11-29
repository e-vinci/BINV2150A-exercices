import { useEffect, useState } from "react";

const Countdown = () => {
  const [input, setInput] = useState("10");
  const [remaining, setRemaining] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const isFinished = isRunning && remaining === 0;
  const isActive = isRunning && remaining > 0;

  // Effet 1 : le décompte
  useEffect(() => {
    if (!isActive) return;
    const intervalId = setInterval(() => {
      setRemaining((prev) => Math.max(prev - 1, 0));
    }, 1000);
    return () => clearInterval(intervalId);
  }, [isActive]);

  // Effet 2 : le titre de l'onglet
  useEffect(() => {
    if (!isFinished) return;
    document.title = "Terminé !";
    return () => {
      document.title = "EC12";
    };
  }, [isFinished]);

  const handleStart = () => {
    setRemaining(Number(input));
    setIsRunning(true);
  };

  const handleReset = () => {
    setIsRunning(false);
    setRemaining(0);
  };

  const canStart = Number(input) > 0 && !isActive;

  return (
    <section>
      <h2>Compte à rebours</h2>
      <input
        type="number"
        min={1}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        disabled={isActive}
      />
      <button onClick={handleStart} disabled={!canStart}>Démarrer</button>
      <button onClick={handleReset}>Réinitialiser</button>
      <p>{isRunning ? `${remaining} s` : ""}</p>
      {isFinished && <p>Terminé !</p>}
    </section>
  );
};

export default Countdown;
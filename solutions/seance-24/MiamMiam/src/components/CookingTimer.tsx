// SOLUTION S24 - fichier ajouté (état du projet après les séances 07 à 23)
import { Button, Paper, Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";

interface CookingTimerProps {
  minutes: number; // temps de cuisson de la recette
}

/** Minuteur de cuisson (séance 18) : démarrer, pause, réinitialiser ; il s'arrête à zéro ou si l'on quitte la page */
const CookingTimer = ({ minutes }: CookingTimerProps) => {
  const [remaining, setRemaining] = useState(minutes * 60); // secondes
  const [running, setRunning] = useState(false);
  const isRunning = running && remaining > 0; // à zéro, le minuteur s'arrête de lui-même (valeur dérivée)

  useEffect(() => {
    if (!isRunning) return; // rien à démarrer, donc rien à nettoyer
    const intervalId = setInterval(() => setRemaining((prev) => Math.max(prev - 1, 0)), 1000);
    return () => clearInterval(intervalId); // pause, arrivée à zéro ou page quittée
  }, [isRunning]);

  const reset = () => {
    setRunning(false);
    setRemaining(minutes * 60);
  };

  return (
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Typography variant="h6" component="h2">
        Minuteur de cuisson
      </Typography>
      <Typography variant="h3" component="p" sx={{ my: 1 }}>
        {remaining === 0
          ? "Terminé !"
          : `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, "0")}`}
      </Typography>
      <Stack direction="row" spacing={1}>
        <Button variant="contained" onClick={() => setRunning((prev) => !prev)} disabled={remaining === 0}>
          {isRunning ? "Pause" : "Démarrer"}
        </Button>
        <Button onClick={reset}>Réinitialiser</Button>
      </Stack>
    </Paper>
  );
};

export default CookingTimer;

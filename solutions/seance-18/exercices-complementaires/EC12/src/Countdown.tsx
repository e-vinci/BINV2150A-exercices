import { Button, Stack, TextField, Typography } from "@mui/material";
import { useEffect, useState } from "react";

const CountDown = () => {
    const [input, setInput] = useState("");
    const [remaining, setRemaining] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    
    useEffect(()=>{
        if (!isRunning) return;

        const id = setInterval(() => {
            setRemaining((prev) => {
                const newVal = prev - 1;
                if (newVal === 0) handleStop();
                return newVal;
            });
        }, 1000);

        return () => clearInterval(id);
    }, [isRunning])

    const handleStart = () => {
        if (Number(input) <= 0) return;
        setIsRunning(true);
        setRemaining(Number(input));
    }

    const handleStop = () => {
        document.title = "Terminé !";
        setIsRunning(false);
        setRemaining(0);
    }

    return (
        <Stack>
            <TextField
                label="Secondes"
                type="number"
                value={input}
                onChange={(e) => setInput(e.target.value)}
            />
            {isRunning && <Typography>{remaining} secondes restantes</Typography>}
            <Button color="error" onClick={()=>handleStart()}>Démarrer le décompte</Button>
        </Stack>
        
    )


}
export default CountDown;
import { Button, Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";

export interface CookingTimerProps {
    cookTime : number;
}

const CookingTimer = ({cookTime}:CookingTimerProps) => {
    const [time,setTime] = useState(cookTime*60);
    const [isRunning,setIsRunning] = useState(false);
    useEffect(()=>{
        if(!isRunning || time===0) return;
        const id = setInterval(()=>setTime((prev)=>prev-1),1000);
        return ()=> clearInterval(id);
    },[isRunning,time]);

    const handleStart = () => {
        setIsRunning(true);
    }
    const handleReset = () => {
        setIsRunning(false);
        setTime(cookTime*60);
    }

    return (
        <Stack direction="row">
            <Button variant="outlined" onClick={()=>handleStart()}>Démarrer</Button>
            <Button variant="outlined" onClick={()=>setIsRunning(false)}>Pause</Button>
            <Button variant="outlined" onClick={()=> handleReset()}>Réinitialiser</Button>
            <Stack direction="column">
                <Typography>{Math.floor(time/60)} : {time%60}</Typography>
            </Stack>
        </Stack>

    )
    

}
export default CookingTimer;
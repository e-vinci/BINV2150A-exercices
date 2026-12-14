import { Button, Card, Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";

const Stopwatch = () => {
 const [time,setTime] = useState(0);
    const [isRunning,setIsRunning] = useState(false);
    const [listTime,setListTime] = useState<number[]>([]);
    
    useEffect(()=>{
        if (!isRunning) return ;
        const id = setInterval(()=>setTime((prev)=>prev+1),100);
        return () => clearInterval(id);
    },[isRunning])
    const handleStart = () => {
        setIsRunning(true)
    }
    const handleStop = () => {
        setIsRunning(false);
        setTime(0);
        setListTime([]);
    }
    const addToList = (time : number) =>{
        setListTime([...listTime,time])
    };

    const formatTime = (t: number) => {
    const tenths = t % 10;
    const totalSeconds = Math.floor(t / 10);
    const seconds = totalSeconds % 60;
    const minutes = Math.floor(totalSeconds / 60);

  return `${minutes}:${seconds}:${tenths}`;
};
    return (
        <Stack direction={"column"}>
        <Stack>
           <Button variant="contained" onClick={()=>handleStart()}>Démarrer</Button>
            <Button variant="contained" onClick={()=>setIsRunning(false)}>Pause</Button>
            <Button variant="contained" onClick={()=>handleStop()}>Remise à zéro</Button>
            <Button variant="outlined" onClick={()=>addToList(time)}>Tour</Button>
           </Stack>
            
            <Typography>{formatTime(time)}</Typography>
            <Card>
                <ol>{listTime.map((l,index)=>(
                    <li key={index}>
                        <Typography>{formatTime(l)}</Typography>
                    </li>
                ))}
                </ol>
            </Card>

        </Stack>
    )
}
export default Stopwatch;
import { Button, Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";

const Clock = () => {
    const [date,setDate] = useState(new Date());
    const [showClock,setShowClock] = useState(true);

    useEffect(()=> {
        if(!showClock) return;
        const id = setInterval(()=>setDate(()=>new Date()),1000);
        return ()=>clearInterval(id);
    },[showClock])

    const toggleClock = () => {
        setShowClock((prev)=>!prev);
    }
    return(
        <Stack>
            <Button variant="outlined" onClick={()=>toggleClock()}>{showClock ? "Masquer l'horloge" : "Afficher l'horloge"}</Button>
            {showClock &&<Typography>{date.toLocaleTimeString()}</Typography>}
        </Stack>

    
    )

}
export default Clock;
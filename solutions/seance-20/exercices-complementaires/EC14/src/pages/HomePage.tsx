import { Button, Checkbox, FormControlLabel, Stack, TextField, Typography } from "@mui/material";
import { useRoom } from "../hooks/useRooms";
import { green } from "@mui/material/colors";
import { Link } from "react-router";
import { useState } from "react";

const HomePageDetail = () =>{
    const {rooms} = useRoom();
    const [capacity,setCapacity] = useState("");
    const [hasProjector,setHasProjector] = useState(false);
    const filteredRooms = rooms.filter((r)=>r.capacity>=Number(capacity) && (r.hasProjector || !hasProjector) )
    return(
        <Stack spacing={2}>
            <Stack direction="row" spacing={2}>
            <TextField label="Capacité minimale" value={capacity} type="number" onChange={(e)=>setCapacity(e.target.value)}></TextField>
            <FormControlLabel label="Avec projecteur" control={<Checkbox checked={hasProjector} onClick={()=>setHasProjector((prev)=>!prev)}/>} />
            </Stack>
            {filteredRooms.map((r)=>
            (<Stack key={r.id} spacing={1}  sx={{border:1,borderColor:green[400], p:2}} >
                <Typography>{r.name}</Typography>
                <Typography>Capacité : {r.capacity}</Typography>
                <Typography>Projecteur :{r.hasProjector ? "oui": "non"}</Typography>
                <Button variant="contained" sx={{color:"#00e676"}} component={Link} to={`/rooms/${r.id}`}>En savoir plus</Button>
            </Stack>
            ))}

        </Stack>
    )
}

export default HomePageDetail;

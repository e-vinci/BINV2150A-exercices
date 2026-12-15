import { useState, type SubmitEvent } from "react";
import type { newReservation,ReservationFormData } from "../models/reservation";
import { Button, MenuItem, Stack, TextField, Typography } from "@mui/material";
import type { Slot } from "../models/room";

const initialForm : ReservationFormData = {
    name : "",
    date : "",
    slot : "8h-10h"
}
export interface ReservationFormProps {
    roomId : number,
    addReservation: (newReservation : newReservation) =>void,
    valid : (id :number,slot:Slot,date : string)=>boolean
    

}
const ReservationForm = ({roomId,addReservation,valid}:ReservationFormProps) => {
    const [form,setForm] = useState<ReservationFormData>(initialForm);
    const [error, setError] = useState<string | null>(null);
    const handleSubmit = (e : SubmitEvent<HTMLFormElement>) =>{
        e.preventDefault();
        if (valid(roomId,form.slot,form.date)){
            setError("Ce créneau est déja pris")
            return;
        }

        
        const newReservation : newReservation = {
            roomId:roomId,
            name:form.name,
            date:form.date,
            slot:form.slot
        }
        addReservation(newReservation);
        setForm(initialForm);
    }
    return(
        <Stack component="form" onSubmit={(e)=>handleSubmit(e)} direction="row" spacing={2} >
            <TextField label="Nom" required value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})}></TextField>
            <TextField label={form.date} required type="date" value={form.date} onChange={(e)=>setForm({...form,date:e.target.value})}></TextField>
            <TextField select label="Créneau" value={form.slot} onChange={(e)=>setForm({...form,slot:e.target.value as Slot})}>
                <MenuItem value="8h-10h">8h-10h</MenuItem>
                <MenuItem value="10h-12h">10h-12h</MenuItem>
                <MenuItem value="13h-15h">13h-15h</MenuItem>
                <MenuItem value="15h-17h">15h-17h</MenuItem>
            </TextField>
            {error && <Typography color="error">{error}</Typography>}
            <Button type="submit" variant="contained">Réserver</Button>

        </Stack>
    )

};
export default ReservationForm;
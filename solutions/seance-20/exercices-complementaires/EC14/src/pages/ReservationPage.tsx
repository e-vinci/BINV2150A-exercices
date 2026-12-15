import { Button, Stack, Typography } from "@mui/material";
import type { Reservation } from "../models/reservation";
export interface ReservationPageProps {
    reservations : Reservation[],
    deleteReservation : (id : number) =>void
}
const ReservationPage = ({reservations,deleteReservation}:ReservationPageProps) =>{
    const sortedReservation = [...reservations].sort((a,b)=> a.date.localeCompare(b.date));
    return(
        <Stack>
            {sortedReservation.map((r)=>(
                <Stack key={r.id} sx={{border:1, p:2}}>
                    <Typography>Nom {r.name}</Typography>
                    <Typography>Numéro de la salle : {r.roomId}</Typography>
                    <Typography>{r.date}</Typography>
                    <Typography>{r.slot}</Typography>
                    <Button variant="outlined" color="error" onClick={()=>deleteReservation(r.id)}>Annuler</Button>
                </Stack>
            )
            )}
        </Stack>
    )
}

export default ReservationPage;

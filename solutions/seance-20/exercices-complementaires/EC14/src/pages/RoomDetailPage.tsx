import { Stack, Typography } from "@mui/material";
import { useParams } from "react-router";
import { useRoom } from "../hooks/useRooms";
import type { newReservation, Reservation } from "../models/reservation";
import ReservationForm from "../components/ReservationForm";
import type { Slot } from "../models/room";
export interface RoomDetailPageProps {
    addReservation: (newReservation : newReservation) =>void,
    valid : (id :number,slot:Slot,date : string)=>boolean,
    reservations : Reservation[]
}
const RoomDetailPage = ({addReservation,valid,reservations}:RoomDetailPageProps) =>{
    const {id} = useParams();
    const {rooms} = useRoom();
    const room = rooms.find((r)=>r.id===Number(id));
    const res = reservations.filter((r)=>r.roomId===room?.id)
    if (!room) {
        return(
            <Typography>La salle n'existe pas</Typography>
        )
    }
    return(
        <Stack>
            <Typography>{room.name}</Typography>
            <Typography>Capacité : {room.capacity}</Typography>
            <Typography>Projecteur :{room.hasProjector ? "oui": "non"}</Typography>
            <Typography></Typography>
            <ReservationForm roomId={room.id} addReservation={addReservation} valid={valid}/>
            {res.map((r)=>(
                <Stack key={r.id} spacing={2} direction="row" sx={{p:1,background:1}}>
                    <Typography>{r.date}</Typography>
                    <Typography>{r.name}</Typography>
                    <Typography>Créneau : {r.slot}</Typography>

                </Stack>
            ))}
        </Stack>
    )
}

export default RoomDetailPage;

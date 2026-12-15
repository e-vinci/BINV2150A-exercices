import { useEffect, useState } from "react"
import type { Reservation, newReservation } from "../models/reservation"
import type { Slot } from "../models/room";
import { loadReservation, saveReservation } from "../utils/storage";

export const useReservation = () => {
    const [reservations,setReservation] = useState<Reservation[]>(()=>loadReservation());
    
    useEffect(()=>{
        saveReservation(reservations)
    },[reservations])
    const isSlotTaken = (id:number,slot :Slot,date : string) => {
        return reservations.some((r)=>r.date===date&&r.roomId===id && r.slot===slot)
    }

    const addReservation = (newReservation : newReservation)=> {

        const newR : Reservation = {...newReservation,id:Date.now()}
        setReservation([...reservations,newR])
    }

    const removeReservation = (id : number) =>{
        setReservation(reservations.filter((r)=>r.id!==id));
    }
    return {reservations,addReservation,removeReservation,isSlotTaken}
}
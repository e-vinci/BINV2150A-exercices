import { SLOTS, type Reservation } from "../models/reservation";


const RESERVATION_KEY = "ec14-reservations";

const isValidReservation = (item : any) : boolean =>{
if (typeof item !== "object" || item === null) return false;
  if (typeof item.id !== "number") return false;
  if (typeof item.roomId !== "number") return false;
  if (typeof item.name !== "string") return false;
  if (typeof item.date !== "string") return false;
  if (!SLOTS.some((slot) => slot === item.slot)) return false;
  return true;
};

export const loadReservations = () : Reservation[] =>{
    try {
        const raw = localStorage.getItem(RESERVATION_KEY);
        if (raw == null) return []

        const data = JSON.parse(raw)
        if(!Array.isArray(data)) return [];
        
        return data.filter(isValidReservation)
    } catch{
        return [];
    }
}

export const saveReservations = (reservations : Reservation []) => {
    localStorage.setItem(RESERVATION_KEY, JSON.stringify(reservations));
}
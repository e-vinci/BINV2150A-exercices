import type { Reservation } from "../models/reservation";

const isObject = (value : unknown): value is Record<string,unknown> =>
    typeof value ==="object" && value != null && !Array.isArray(value);

const SLOTS = ["8h-10h", "10h-12h", "13h-15h", "15h-17h"];

const isReservation = (value:unknown): value is Reservation =>
    isObject(value) && typeof value.id ==="number" && typeof value.roomId==="number" && typeof value.name ==="string" 
    && typeof value.date === "string" && typeof value.slot ==="string" && SLOTS.includes(value.slot);

const isReservationArray = (value : unknown) : value is Reservation[] =>
    Array.isArray(value) && value.every((item)=> isReservation(item));

const KEY = "ec14.reservation";
export const loadReservation = ()=> {
    const stored = localStorage.getItem(KEY);
    try{
        const parsed = stored ? JSON.parse(stored) : [];
        return isReservationArray(parsed) ? parsed : [];
    } catch {
        return []
    }
};

export const saveReservation = (reservation : Reservation[]) => {
    localStorage.setItem(KEY,JSON.stringify(reservation));
}
import type { Slot } from "./room";

export interface Reservation {
    id : number,
    roomId : number,
    name : string,
    date : string,
    slot : Slot
}

export interface ReservationFormData{
    name : string,
    date : string,
    slot : Slot
}
export type newReservation = Omit<Reservation,"id"> 
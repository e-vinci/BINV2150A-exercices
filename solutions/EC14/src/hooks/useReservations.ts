import { useEffect, useState } from "react";
import type { NewReservation, Reservation } from "../models/reservation";
import { loadReservations, saveReservations } from "../utils/storage";

export const useReservations = () => {
  const [reservations, setReservations] = useState<Reservation[]>(() => loadReservations());

  useEffect(() => {
    saveReservations(reservations);
  }, [reservations]);

  const addReservation = (newReservation: NewReservation): boolean => {
    const alreadyTaken = reservations.some(
      (r) =>
        r.roomId === newReservation.roomId &&
        r.date === newReservation.date &&
        r.slot === newReservation.slot
    );
    if (alreadyTaken) return false;

    setReservations([...reservations, { ...newReservation, id: Date.now() }]);
    return true;
  };

  const cancelReservation = (id: number) => {
    setReservations(reservations.filter((r) => r.id !== id));
  };

  const getRoomReservations = (roomId: number) =>
    reservations.filter((r) => r.roomId === roomId);

  const sortedReservations = [...reservations].sort((a, b) =>
    (a.date + a.slot).localeCompare(b.date + b.slot)
  );

  return { reservations, sortedReservations, addReservation, cancelReservation, getRoomReservations };
};
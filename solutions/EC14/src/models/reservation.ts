export const SLOTS = ["8h-10h", "10h-12h", "13h-15h", "15h-17h"] as const;

export type Slot = (typeof SLOTS)[number]; // "8h-10h" | "10h-12h" | ...

export interface Reservation {
  id: number;
  roomId: number;
  name: string;
  date: string; // format "2026-12-15", donné par <input type="date">
  slot: Slot;
}

export type NewReservation = Omit<Reservation, "id">;
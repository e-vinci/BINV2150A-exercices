import type { Room } from "../models/room";

export const rooms: Room[] = [
  { id: 1, name: "Salle Pascal", capacity: 4, hasProjector: false },
  { id: 2, name: "Salle Turing", capacity: 6, hasProjector: true },
  { id: 3, name: "Salle Hopper", capacity: 8, hasProjector: true },
  { id: 4, name: "Salle Lovelace", capacity: 10, hasProjector: false },
  { id: 5, name: "Salle Curie", capacity: 20, hasProjector: true },
];
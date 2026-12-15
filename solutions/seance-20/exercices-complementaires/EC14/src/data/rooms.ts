import type { Room } from "../models/room";

export const rooms: Room[] = [
  { id: 1, name: "Salle Ada Lovelace", capacity: 4, hasProjector: false },
  { id: 2, name: "Salle Alan Turing", capacity: 8, hasProjector: true },
  { id: 3, name: "Salle Grace Hopper", capacity: 6, hasProjector: false },
  { id: 4, name: "Salle Linus Torvalds", capacity: 12, hasProjector: true },
  { id: 5, name: "Salle Margaret Hamilton", capacity: 20, hasProjector: true },
];

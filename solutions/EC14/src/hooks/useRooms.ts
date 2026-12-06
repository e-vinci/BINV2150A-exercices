import { rooms } from "../data/room";
export const useRooms= ()  =>{
    const getRoom = (id : number) => rooms.find((room) => room.id === id);
    return { rooms, getRoom };
};


import { useState } from "react";
import type { Room } from "../models/room";;

export const useRoomFilters = ( rooms : Room[]) =>{
    const [onlyProjector, setOnlyProjector] = useState(false);
    const [minCapacity, setMinCapacity] = useState("");

    const filteredRooms = rooms.filter((room) =>{
        if(onlyProjector && !room.hasProjector) return false;
        if(minCapacity !== "" && room.capacity<Number(minCapacity)) return false;

        return true; 
    });

    return { onlyProjector, setOnlyProjector, minCapacity, setMinCapacity, filteredRooms };
}
export interface Room {
    id : number,
    name : string,
    capacity : number,
    hasProjector : boolean
};

export type Slot = "8h-10h" | "10h-12h" | "13h-15h" | "15h-17h";
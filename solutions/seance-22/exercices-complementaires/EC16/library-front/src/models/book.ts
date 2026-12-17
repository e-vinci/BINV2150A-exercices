export interface Book {
    id : number,
    title : string,
    author : string,
    year : number,
    available : boolean
};

export type NewBook = Omit<Book,"id"|"available">;

export interface Book {
    id : number,
    title : string,
    author : string,
    year : number,
    borrowerId : number|null
};

export type NewBook = Omit<Book,"id"|"borrowerId">;

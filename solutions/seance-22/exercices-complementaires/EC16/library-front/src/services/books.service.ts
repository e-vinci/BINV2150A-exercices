import type { Book, NewBook } from "../models/book";

const API_URL = "/api";

export const getBooks = async (): Promise<Book[]> => {
    const response = await fetch(`${API_URL}/books`);
    if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
    const books = await response.json();
    return books as Book[];
};

export const getBook = async (id : number): Promise<Book> => {
    const response = await fetch(`${API_URL}/books/${id}`);
    if (response.status === 404) throw new Error("Livre introuvable");
    if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
    const book = await response.json();
    return book as Book;
};

export const createBook = async (newBook : NewBook): Promise<Book> => {
    const response = await fetch(`${API_URL}/books`,{
        method : "POST",
        headers : {"Content-Type" : "application/json"},
        body : JSON.stringify(newBook)
    });
    if (response.status === 400) throw new Error("Livre invalide");
    if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
    const book = await response.json();
    return book as Book;
};

export const deleteBook = async (id : number) => {
    const response = await fetch(`${API_URL}/books/${id}`,{method : "DELETE"});
    if (response.status === 404) throw new Error("Livre introuvable");
    if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
};

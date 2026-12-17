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

export const createBook = async (newBook : NewBook, token : string): Promise<Book> => {
    const response = await fetch(`${API_URL}/books`,{
        method : "POST",
        headers : {"Content-Type" : "application/json", "Authorization" : token},
        body : JSON.stringify(newBook)
    });
    if (response.status === 400) throw new Error("Livre invalide");
    if (response.status === 401) throw new Error("Vous devez être connecté");
    if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
    const book = await response.json();
    return book as Book;
};

export const deleteBook = async (id : number, token : string): Promise<void> => {
    const response = await fetch(`${API_URL}/books/${id}`,{
        method : "DELETE",
        headers : {"Authorization" : token}
    });
    if (response.status === 401) throw new Error("Vous devez être connecté");
    if (response.status === 403) throw new Error("Seul un administrateur peut supprimer un livre");
    if (response.status === 404) throw new Error("Livre introuvable");
    if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
};

export const borrowBook = async (id : number, token : string): Promise<void> => {
    const response = await fetch(`${API_URL}/books/${id}/borrow`,{
        method : "PUT",
        headers : {"Authorization" : token}
    });
    if (response.status === 401) throw new Error("Vous devez être connecté");
    if (response.status === 404) throw new Error("Livre introuvable");
    if (response.status === 409) throw new Error("Ce livre est déjà emprunté");
    if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
};

export const returnBook = async (id : number, token : string): Promise<void> => {
    const response = await fetch(`${API_URL}/books/${id}/return`,{
        method : "PUT",
        headers : {"Authorization" : token}
    });
    if (response.status === 401) throw new Error("Vous devez être connecté");
    if (response.status === 403) throw new Error("Vous n'êtes pas l'emprunteur de ce livre");
    if (response.status === 404) throw new Error("Livre introuvable");
    if (response.status === 409) throw new Error("Ce livre n'est pas emprunté");
    if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
};

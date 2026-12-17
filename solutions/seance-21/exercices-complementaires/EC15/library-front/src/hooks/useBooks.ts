import { useEffect, useState } from "react";
import type { Book, NewBook } from "../models/book";
import { createBook, deleteBook, getBooks } from "../services/books.service";

export const useBooks = () => {
    const [books,setBooks] = useState<Book[]>([]);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState<string|null>(null);

    useEffect(()=>{
        getBooks().then((data)=>setBooks(data))
        .catch((err:unknown)=>setError(err instanceof Error ? err.message : "Erreur inconnue"))
        .finally(()=>setLoading(false))
    },[])

    const addBook = async (newBook : NewBook): Promise<Book> => {
        const book = await createBook(newBook);
        setBooks((prev)=>[...prev,book]);
        return book;
    }

    const removeBook = async (id : number) => {
        await deleteBook(id);
        setBooks((prev)=>prev.filter((b)=>b.id!==id));
    }

    return {books,loading,error,addBook,removeBook}
};

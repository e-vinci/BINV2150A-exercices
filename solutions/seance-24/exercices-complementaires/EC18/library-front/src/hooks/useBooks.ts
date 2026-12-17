import { useEffect, useState } from "react";
import type { Book, NewBook } from "../models/book";
import * as booksService from "../services/books.service";

export const useBooks = (token : string|null) => {
    const [books,setBooks] = useState<Book[]>([]);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState<string|null>(null);

    useEffect(()=>{
        booksService.getBooks().then((data)=>setBooks(data))
        .catch((err:unknown)=>setError(err instanceof Error ? err.message : "Erreur inconnue"))
        .finally(()=>setLoading(false))
    },[])

    const addBook = async (newBook : NewBook): Promise<Book> => {
        if (!token) throw new Error("Vous devez être connecté");
        const book = await booksService.createBook(newBook,token);
        setBooks((prev)=>[...prev,book]);
        return book;
    }

    const removeBook = async (id : number) => {
        if (!token) throw new Error("Vous devez être connecté");
        await booksService.deleteBook(id,token);
        setBooks((prev)=>prev.filter((b)=>b.id!==id));
    }

    const borrowBook = async (id : number, userId : number) => {
        if (!token) throw new Error("Vous devez être connecté");
        await booksService.borrowBook(id,token);
        setBooks((prev)=>prev.map((b)=>b.id===id ? {...b,borrowerId:userId} : b));
    }

    const returnBook = async (id : number) => {
        if (!token) throw new Error("Vous devez être connecté");
        await booksService.returnBook(id,token);
        setBooks((prev)=>prev.map((b)=>b.id===id ? {...b,borrowerId:null} : b));
    }

    return {books,loading,error,addBook,removeBook,borrowBook,returnBook}
};

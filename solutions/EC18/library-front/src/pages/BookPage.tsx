import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { useBook } from "../hooks/useBook";
import type { User } from "../models/user";
import { borrowBook, deleteBook, returnBook } from "../services/books.service";

interface BookPageProps {
  token: string | null;
  user: User | null;
}

const BookPage = ({ token, user }: BookPageProps) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { book, setBook, loading, error } = useBook(Number(id));
  const [actionError, setActionError] = useState("");

  if (loading) return <p>Chargement...</p>;

  if (error || !book) {
    return (
      <>
        <p>Livre introuvable.</p>
        <Link to="/">Retour aux livres</Link>
      </>
    );
  }

  const isAvailable = book.borrowerId === null;
  const canBorrow = user !== null && isAvailable;
  const canReturn = user !== null && book.borrowerId === user.id;
  const canDelete = user !== null && user.role === "admin";

  const handleBorrow = async () => {
    if (token === null || user === null) return;
    setActionError("");
    try {
      await borrowBook(book.id, token);
      setBook({ ...book, borrowerId: user.id }); // après la réponse du serveur
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "Erreur inconnue");
    }
  };

  const handleReturn = async () => {
    if (token === null) return;
    setActionError("");
    try {
      await returnBook(book.id, token);
      setBook({ ...book, borrowerId: null });
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "Erreur inconnue");
    }
  };

  const handleDelete = async () => {
    if (token === null) return;
    setActionError("");
    try {
      await deleteBook(book.id, token);
      navigate("/");
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "Erreur inconnue");
    }
  };

  return (
    <>
      <h1>{book.title}</h1>
      <p>Auteur : {book.author}</p>
      <p>Année : {book.year}</p>
      <p>{isAvailable ? "Disponible" : "Emprunté"}</p>

      {canBorrow && <button onClick={handleBorrow}>Emprunter</button>}
      {canReturn && <button onClick={handleReturn}>Rendre</button>}
      {canDelete && <button onClick={handleDelete}>Supprimer</button>}
      {actionError !== "" && <p>{actionError}</p>}

      <p>
        <Link to="/">Retour aux livres</Link>
      </p>
    </>
  );
};

export default BookPage;
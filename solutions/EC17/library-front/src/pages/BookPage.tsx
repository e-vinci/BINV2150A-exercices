import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { useBook } from "../hooks/useBook";
import { deleteBook } from "../services/books.service";

const BookPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { book, loading, error } = useBook(Number(id));
  const [deleteError, setDeleteError] = useState("");

  if (loading) return <p>Chargement...</p>;

  if (error || !book) {
    return (
      <>
        <p>Livre introuvable.</p>
        <Link to="/">Retour aux livres</Link>
      </>
    );
  }

  const handleDelete = async () => {
    try {
      await deleteBook(book.id);
      navigate("/");
    } catch {
      setDeleteError("Impossible de supprimer le livre. Réessayez.");
    }
  };

  return (
    <>
      <h1>{book.title}</h1>
      <p>Auteur : {book.author}</p>
      <p>Année : {book.year}</p>
      <p>{book.available ? "Disponible" : "Emprunté"}</p>

      <button onClick={handleDelete}>Supprimer</button>
      {deleteError !== "" && <p>{deleteError}</p>}
      <p>
        <Link to="/">Retour aux livres</Link>
      </p>
    </>
  );
};

export default BookPage;
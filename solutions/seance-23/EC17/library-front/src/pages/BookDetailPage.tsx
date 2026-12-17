// SOLUTION EC15 - étapes 5 et 6 : fichier ajouté (page « /books/:id » : le livre chargé avec getBook et le bouton « Supprimer »)
import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useBook } from "../hooks/useBook";
import { errorMessage } from "../utils/errors";

interface BookDetailPageProps {
  onDelete: (id: number) => Promise<void>;
}

const BookDetailPage = ({ onDelete }: BookDetailPageProps) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { book, loading, error } = useBook(Number(id));
  const [deleteError, setDeleteError] = useState<string | null>(null);

  // SOLUTION EC15 - étape 5 : chargement, puis « Livre introuvable » pour un id inconnu
  if (loading) return <p>Chargement du livre…</p>;
  if (!book) return <p className="error">{error}</p>; // pas de livre : l'erreur dit pourquoi (« Livre introuvable » pour un 404)

  // SOLUTION EC15 - étape 6 : DELETE, puis retour à la liste
  const handleDelete = async () => {
    try {
      await onDelete(book.id);
      navigate("/");
    } catch (err) {
      setDeleteError(errorMessage(err));
    }
  };

  return (
    <>
      <h1>{book.title}</h1>
      <p>
        {book.author}, {book.year}
      </p>
      <p className={book.available ? "available" : "borrowed"}>{book.available ? "Disponible" : "Emprunté"}</p>
      <button onClick={handleDelete}>Supprimer</button>
      {deleteError && <p className="error">{deleteError}</p>}
    </>
  );
};

export default BookDetailPage;

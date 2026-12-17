// SOLUTION EC15 - étapes 5 et 6 : fichier ajouté (page « /books/:id » : le livre chargé avec getBook et le bouton « Supprimer »)
// SOLUTION EC18 - étapes 4 à 6 : boutons « Emprunter », « Rendre » et « Supprimer » selon l'utilisateur connecté
import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useBook } from "../hooks/useBook";
import type { Book } from "../models/book"; // SOLUTION EC18 - étape 4
import type { User } from "../models/user"; // SOLUTION EC18 - étapes 4 et 6
import { errorMessage } from "../utils/errors";

interface BookDetailPageProps {
  user: User | null; // SOLUTION EC18 - étapes 4 et 6
  onDelete: (id: number) => Promise<void>;
  onBorrow: (id: number) => Promise<Book>; // SOLUTION EC18 - étape 4 : renvoie le livre tel que le serveur l'a enregistré
  onReturn: (id: number) => Promise<Book>; // SOLUTION EC18 - étape 4
}

const BookDetailPage = ({ user, onDelete, onBorrow, onReturn }: BookDetailPageProps) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { book, loading, error, setBook } = useBook(Number(id)); // SOLUTION EC18 - étape 5 : setBook
  const [actionError, setActionError] = useState<string | null>(null); // SOLUTION EC18 - étape 5 : erreur de n'importe quelle action

  // SOLUTION EC15 - étape 5 : chargement, puis « Livre introuvable » pour un id inconnu
  if (loading) return <p>Chargement du livre…</p>;
  if (!book) return <p className="error">{error}</p>; // pas de livre : l'erreur dit pourquoi (« Livre introuvable » pour un 404)

  // SOLUTION EC18 - étape 5 : chaque action attend la réponse du serveur ; un refus (403, 409...) affiche son message
  const runAction = async (action: () => Promise<void>) => {
    try {
      setActionError(null);
      await action();
    } catch (err) {
      setActionError(errorMessage(err));
    }
  };

  // SOLUTION EC15 - étape 6 : DELETE, puis retour à la liste (SOLUTION EC18 - étape 5 : erreur affichée par runAction, 403 compris)
  const handleDelete = () =>
    runAction(async () => {
      await onDelete(book.id);
      navigate("/");
    });

  // SOLUTION EC18 - étapes 4 et 5 : PUT, puis affichage du livre relu sur le serveur (mise à jour pessimiste)
  const handleBorrow = () => runAction(async () => setBook(await onBorrow(book.id)));
  const handleReturn = () => runAction(async () => setBook(await onReturn(book.id)));

  // SOLUTION EC18 - étapes 4 et 6 : ce qui est masqué ici est aussi refusé par le backend (401, 403, 409)
  const canBorrow = user !== null && book.borrowerId === null;
  const canReturn = user !== null && book.borrowerId === user.id;
  const canDelete = user?.role === "admin";

  return (
    <>
      <h1>{book.title}</h1>
      <p>
        {book.author}, {book.year}
      </p>
      {/* SOLUTION EC18 - étape 4 : disponible = sans emprunteur */}
      <p className={book.borrowerId === null ? "available" : "borrowed"}>
        {book.borrowerId === null ? "Disponible" : "Emprunté"}
        {canReturn && " par vous"}
      </p>
      {canBorrow && <button onClick={handleBorrow}>Emprunter</button>}
      {canReturn && <button onClick={handleReturn}>Rendre</button>}
      {canDelete && <button onClick={handleDelete}>Supprimer</button>}
      {actionError && <p className="error">{actionError}</p>}
    </>
  );
};

export default BookDetailPage;

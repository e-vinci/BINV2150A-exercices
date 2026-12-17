// SOLUTION EC15 - étape 6 : fichier ajouté (page « /books/new » : POST, puis navigation vers la page du livre créé)
import { useState } from "react";
import { Navigate, useNavigate } from "react-router"; // SOLUTION EC17 - étape 6 : Navigate
import BookForm from "../components/BookForm";
import type { Book, NewBook } from "../models/book";
import { errorMessage } from "../utils/errors";

interface AddBookPageProps {
  isLoggedIn: boolean; // SOLUTION EC17 - étape 6
  onAdd: (newBook: NewBook) => Promise<Book>;
}

const AddBookPage = ({ isLoggedIn, onAdd }: AddBookPageProps) => { // SOLUTION EC17 - étape 6 : isLoggedIn ajouté
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  // SOLUTION EC17 - étape 6 : page réservée aux utilisateurs connectés (après les hooks, qui doivent toujours être appelés)
  if (!isLoggedIn) return <Navigate to="/login" replace />;

  const handleAdd = async (newBook: NewBook) => {
    try {
      const created = await onAdd(newBook);
      navigate(`/books/${created.id}`); // l'id vient de l'API
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  return (
    <>
      <h1>Ajouter un livre</h1>
      <BookForm onSubmit={handleAdd} />
      {error && <p className="error">{error}</p>}
    </>
  );
};

export default AddBookPage;

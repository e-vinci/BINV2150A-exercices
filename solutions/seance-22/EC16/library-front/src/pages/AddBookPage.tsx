// SOLUTION EC15 - étape 6 : fichier ajouté (page « /books/new » : POST, puis navigation vers la page du livre créé)
import { useState } from "react";
import { useNavigate } from "react-router";
import BookForm from "../components/BookForm";
import type { Book, NewBook } from "../models/book";
import { errorMessage } from "../utils/errors";

interface AddBookPageProps {
  onAdd: (newBook: NewBook) => Promise<Book>;
}

const AddBookPage = ({ onAdd }: AddBookPageProps) => {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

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

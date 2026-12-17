import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate, Navigate } from "react-router";
import { createBook } from "../services/books.service";

interface NewBookPageProps {                                // ← nouveau
  isLoggedIn: boolean;
}
const NewBookPage = ({ isLoggedIn }: NewBookPageProps) => {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState("");
  const [available, setAvailable] = useState(true);
  const [error, setError] = useState("");

  if (!isLoggedIn) return <Navigate to="/login" replace />;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (title.trim() === "" || author.trim() === "" || Number(year) <= 0) {
      setError("Titre, auteur et année (positive) sont obligatoires.");
      return;
    }

    try {
      const created = await createBook({
        title: title.trim(),
        author: author.trim(),
        year: Number(year),
        available,
      });
      navigate(`/books/${created.id}`);
    } catch {
      setError("Impossible d'enregistrer le livre. Réessayez.");
    }
  };

  return (
    <>
      <h1>Ajouter un livre</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Titre :
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
        </label>
        <label>
          Auteur :
          <input value={author} onChange={(e) => setAuthor(e.target.value)} />
        </label>
        <label>
          Année :
          <input type="number" value={year} onChange={(e) => setYear(e.target.value)} />
        </label>
        <label>
          <input
            type="checkbox"
            checked={available}
            onChange={(e) => setAvailable(e.target.checked)}
          />
          Disponible
        </label>

        <button type="submit">Ajouter</button>
        {error !== "" && <p>{error}</p>}
      </form>
    </>
  );
};

export default NewBookPage;
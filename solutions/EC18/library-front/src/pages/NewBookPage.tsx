import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate, Navigate } from "react-router";
import { createBook } from "../services/books.service";

interface NewBookPageProps {                                // ← nouveau
  token: string | null;
}
const NewBookPage = ({ token }: NewBookPageProps) => {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState("");
  
  const [error, setError] = useState("");

  if (token === null) return <Navigate to="/login" replace />;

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
      },token);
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
          
          Disponible
        </label>

        <button type="submit">Ajouter</button>
        {error !== "" && <p>{error}</p>}
      </form>
    </>
  );
};

export default NewBookPage;
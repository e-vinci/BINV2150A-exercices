// SOLUTION EC15 - étape 6 : fichier ajouté (formulaire d'ajout ; il transmet le livre saisi, la page décide quoi en faire)
import { useState, type ChangeEvent, type SubmitEvent } from "react";
import type { NewBook } from "../models/book";

interface BookFormProps {
  onSubmit: (newBook: NewBook) => void;
}

const BookForm = ({ onSubmit }: BookFormProps) => {
  const [form, setForm] = useState({ title: "", author: "", year: "" });

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit({ ...form, year: Number(form.year) }); // un champ de formulaire contient toujours du texte
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Titre
        <input name="title" value={form.title} onChange={handleChange} required />
      </label>
      <label>
        Auteur
        <input name="author" value={form.author} onChange={handleChange} required />
      </label>
      <label>
        Année
        <input type="number" name="year" value={form.year} onChange={handleChange} required />
      </label>
      <button type="submit">Ajouter</button>
    </form>
  );
};

export default BookForm;

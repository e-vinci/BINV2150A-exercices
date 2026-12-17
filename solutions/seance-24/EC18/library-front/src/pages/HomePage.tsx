// SOLUTION EC15 - étape 4 : fichier ajouté (page « / » : la liste, ou un message pendant le chargement et en cas d'erreur)
import BookList from "../components/BookList";
import type { Book } from "../models/book";

interface HomePageProps {
  books: Book[];
  loading: boolean;
  error: string | null;
}

const HomePage = ({ books, loading, error }: HomePageProps) => {
  if (loading) return <p>Chargement des livres…</p>;
  if (error) return <p className="error">Impossible de charger les livres : {error}</p>;
  return (
    <>
      <h1>Livres</h1>
      <BookList books={books} />
    </>
  );
};

export default HomePage;

import { Link } from "react-router";
import { useBooks } from "../hooks/useBooks";

const HomePage = () => {
  const { books, loading, error } = useBooks();

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>Impossible de charger les livres : {error}</p>;

  return (
    <>
      <h1>Livres</h1>
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            <Link to={`/books/${book.id}`}>{book.title}</Link> ({book.author}) :{" "}
            {book.borrowerId === null ? "disponible" : "emprunté"}
          </li>
        ))}
      </ul>
    </>
  );
};

export default HomePage;
import { Link, Navigate } from "react-router";
import { useMyLoans } from "../hooks/useMyLoans";

interface LoansPageProps {
  token: string | null;
}

const LoansPage = ({ token }: LoansPageProps) => {
  const { books, loading, error } = useMyLoans(token);

  if (token === null) return <Navigate to="/login" replace />;
  if (loading) return <p>Chargement...</p>;
  if (error) return <p>Impossible de charger vos emprunts : {error}</p>;

  return (
    <>
      <h1>Mes emprunts</h1>
      {books.length === 0 && <p>Vous n'avez emprunté aucun livre.</p>}
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            <Link to={`/books/${book.id}`}>{book.title}</Link> ({book.author})
          </li>
        ))}
      </ul>
    </>
  );
};

export default LoansPage;
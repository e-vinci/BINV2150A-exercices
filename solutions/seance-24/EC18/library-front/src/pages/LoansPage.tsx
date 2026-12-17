// SOLUTION EC18 - étape 6 : fichier ajouté (page « /loans », « Mes emprunts », réservée aux utilisateurs connectés)
import { Navigate } from "react-router";
import BookList from "../components/BookList";
import { useLoans } from "../hooks/useLoans";

interface LoansPageProps {
  token: string | null;
}

const LoansPage = ({ token }: LoansPageProps) => {
  const { loans, loading, error } = useLoans(token);

  if (!token) return <Navigate to="/login" replace />; // après le hook, qui doit toujours être appelé
  if (loading) return <p>Chargement de vos emprunts…</p>;
  if (error) return <p className="error">Impossible de charger vos emprunts : {error}</p>;

  return (
    <>
      <h1>Mes emprunts</h1>
      {loans.length === 0 ? <p>Vous n'avez emprunté aucun livre.</p> : <BookList books={loans} />}
    </>
  );
};

export default LoansPage;

// SOLUTION EC15 - étapes 4 à 6 : fichier ajouté (useBooks appelé une seule fois, routes de React Router)
import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "./components/Layout";
import { useAuth } from "./hooks/useAuth"; // SOLUTION EC17 - étape 2
import { useBooks } from "./hooks/useBooks";
import AddBookPage from "./pages/AddBookPage";
import BookDetailPage from "./pages/BookDetailPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage"; // SOLUTION EC17 - étape 4
import NotFoundPage from "./pages/NotFoundPage";
import RegisterPage from "./pages/RegisterPage"; // SOLUTION EC17 - étape 4

const App = () => {
  // SOLUTION EC17 - étape 2 : useAuth appelé une seule fois ; deux appels créeraient deux sessions indépendantes
  const auth = useAuth();
  const isLoggedIn = auth.token !== null; // valeur dérivée : un token est enregistré
  const { books, loading, error, addBook, deleteBook } = useBooks();

  return (
    <BrowserRouter>
      <Routes>
        {/* SOLUTION EC17 - étapes 5 et 6 : l'en-tête reçoit l'utilisateur, la page d'ajout sait si quelqu'un est connecté */}
        <Route path="/" element={<Layout user={auth.user} isLoggedIn={isLoggedIn} onLogout={auth.logout} />}>
          <Route index element={<HomePage books={books} loading={loading} error={error} />} />
          {/* SOLUTION EC17 - étape 4 : chaque page reçoit uniquement l'action dont elle a besoin */}
          <Route path="login" element={<LoginPage onLogin={auth.login} />} />
          <Route path="register" element={<RegisterPage onRegister={auth.register} />} />
          <Route path="books/new" element={<AddBookPage isLoggedIn={isLoggedIn} onAdd={addBook} />} />
          <Route path="books/:id" element={<BookDetailPage onDelete={deleteBook} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;

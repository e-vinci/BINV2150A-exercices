// SOLUTION EC15 - étapes 4 à 6 : fichier ajouté (useBooks appelé une seule fois, routes de React Router)
import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "./components/Layout";
import { useBooks } from "./hooks/useBooks";
import AddBookPage from "./pages/AddBookPage";
import BookDetailPage from "./pages/BookDetailPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";

const App = () => {
  const { books, loading, error, addBook, deleteBook } = useBooks();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage books={books} loading={loading} error={error} />} />
          <Route path="books/new" element={<AddBookPage onAdd={addBook} />} />
          <Route path="books/:id" element={<BookDetailPage onDelete={deleteBook} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;

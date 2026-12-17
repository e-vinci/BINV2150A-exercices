import { Route, Routes } from "react-router";
import Layout from "./components/Layout";
import { useAuth } from "./hooks/useAuth";
import BookPage from "./pages/BookPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import NewBookPage from "./pages/NewBookPage";
import NotFoundPage from "./pages/NotFoundPage";
import RegisterPage from "./pages/RegisterPage";

const App = () => {
  const auth = useAuth();
  const isLoggedIn = auth.token !== null; // valeur dérivée, pas un état de plus

  return (
    <Routes>
      <Route
        path="/"
        element={<Layout user={auth.user} isLoggedIn={isLoggedIn} onLogout={auth.logout} />}
      >
        <Route index element={<HomePage />} />
        <Route path="login" element={<LoginPage onLogin={auth.login} />} />
        <Route path="register" element={<RegisterPage onRegister={auth.register} />} />
        <Route path="books/new" element={<NewBookPage isLoggedIn={isLoggedIn} />} />
        <Route path="books/:id" element={<BookPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
};

export default App;
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "./components/Layout";
import { useAuth } from "./hooks/useAuth";
import { useBooks } from "./hooks/useBooks";
import AddBookPage from "./pages/AddBookPage";
import BookDetailPage from "./pages/BookDetailPage";
import HomePage from "./pages/HomePage";
import LoansPage from "./pages/LoansPage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";
import RegisterPage from "./pages/RegisterPage";

const theme = createTheme({
  palette : {
    primary : { main : "#5d4037"}
  }
});

const App = () => {
  const {token,user,login,register,logout} = useAuth();
  const {books,loading,error,addBook,removeBook,borrowBook,returnBook} = useBooks(token);

  const isLoggin = token!==null;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline/>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout user={user} isLoggin={isLoggin} logout={logout}/>}>
            <Route index element={<HomePage books={books} loading={loading} error={error}/>}/>
            <Route path="books/new" element={<AddBookPage addBook={addBook} isLoggin={isLoggin}/>}/>
            <Route path="books/:id" element={<BookDetailPage user={user} removeBook={removeBook} borrowBook={borrowBook} returnBook={returnBook}/>}/>
            <Route path="loans" element={<LoansPage token={token} returnBook={returnBook}/>}/>
            <Route path="login" element={<LoginPage onLogin={login}/>}/>
            <Route path="register" element={<RegisterPage onRegister={register}/>}/>
            <Route path="*" element={<NotFoundPage/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;

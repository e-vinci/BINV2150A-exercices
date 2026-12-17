import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "./components/Layout";
import { useBooks } from "./hooks/useBooks";
import AddBookPage from "./pages/AddBookPage";
import BookDetailPage from "./pages/BookDetailPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";

const theme = createTheme({
  palette : {
    primary : { main : "#5d4037"}
  }
});

const App = () => {
  const {books,loading,error,addBook,removeBook} = useBooks();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline/>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout/>}>
            <Route index element={<HomePage books={books} loading={loading} error={error}/>}/>
            <Route path="books/new" element={<AddBookPage addBook={addBook}/>}/>
            <Route path="books/:id" element={<BookDetailPage removeBook={removeBook}/>}/>
            <Route path="*" element={<NotFoundPage/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;

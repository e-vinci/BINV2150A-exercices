import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import miammiam from "./assets/miammiam.png";
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import AddRecipePage from "./pages/AddRecipePage";
import RecipeDetailPage from "./pages/RecipeDetailPage";
import NotFoundPage from "./pages/NotFoundPage";
import { useRecipes } from "./hooks/useRecipes";
import { useFavorites } from "./hooks/useFavorites";

const theme = createTheme({
  palette: {
    primary: { main: "#e65100" },
  },
});

const App = () => {
  const { recipes, addRecipe, deleteRecipe } = useRecipes();
  const { favoriteIds, toggleFavorite, isFavorite } = useFavorites();
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  const handleDeleteRecipe = (id: number) => {
    deleteRecipe(id);
    if (isFavorite(id)) toggleFavorite(id);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <img src={miammiam} alt="MiamMiam" />
      <BrowserRouter useTransitions={false}>
        <Routes>
          <Route path="/" element={<Layout title="MiamMiam" favoritesCount={favoriteIds.length} />}>
            <Route
              index
              element={
                <HomePage
                  recipes={recipes}
                  favoritesOnly={favoritesOnly}
                  onFavoritesOnlyChange={setFavoritesOnly}
                  favoriteIds={favoriteIds}
                  onToggleFavorite={toggleFavorite}
                />
              }
            />
            <Route path="recipes/new" element={<AddRecipePage onAdd={addRecipe} />} />
            <Route path="recipes/:id" element={<RecipeDetailPage recipes={recipes} onDelete={handleDeleteRecipe} />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
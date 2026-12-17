import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import miammiam from "./assets/miammiam.png";
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import AddRecipePage from "./pages/AddRecipePage";
import RecipeDetailPage from "./pages/RecipeDetailPage";
import NotFoundPage from "./pages/NotFoundPage";
import { recipes as initialRecipes } from "./data/recipes";
import type { NewRecipe, Recipe } from "./models/recipe";

const theme = createTheme({
  palette: {
    primary: { main: "#e65100" },
  },
});

const App = () => {
  const [recipes, setRecipes] = useState<Recipe[]>(initialRecipes);
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  const addRecipe = (newRecipe: NewRecipe) => {
    const recipe: Recipe = { ...newRecipe, id: Date.now(), authorId: 1 };
    setRecipes([...recipes, recipe]);
  };

  const deleteRecipe = (id: number) => {
    setRecipes(recipes.filter((recipe) => recipe.id !== id));
    setFavoriteIds(favoriteIds.filter((favoriteId) => favoriteId !== id));
  };

  const toggleFavorite = (id: number) => {
    if (favoriteIds.includes(id)) {
      setFavoriteIds(favoriteIds.filter((favoriteId) => favoriteId !== id));
    } else {
      setFavoriteIds([...favoriteIds, id]);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <img src={miammiam} alt="MiamMiam" />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout title="MiamMiam" favoritesCount={favoriteIds.length} />}>
            <Route
              index
              element={
                <HomePage
                  recipes={recipes}
                  query={query}
                  onQueryChange={setQuery}
                  categoryId={categoryId}
                  onCategoryChange={setCategoryId}
                  favoritesOnly={favoritesOnly}
                  onFavoritesOnlyChange={setFavoritesOnly}
                  favoriteIds={favoriteIds}
                  onToggleFavorite={toggleFavorite}
                  onDelete={deleteRecipe}
                />
              }
            />
            <Route path="recipes/new" element={<AddRecipePage onAdd={addRecipe} />} />
            <Route path="recipes/:id" element={<RecipeDetailPage recipes={recipes} />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
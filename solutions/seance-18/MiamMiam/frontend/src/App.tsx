import { useEffect, useState } from "react";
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
import { loadFavorites, saveFavorites } from "./utils/storage";

const theme = createTheme({
  palette: {
    primary: { main: "#e65100" },
  },
});

const App = () => {
  const [recipes, setRecipes] = useState<Recipe[]>(initialRecipes);
  const [favoriteIds, setFavoriteIds] = useState<number[]>(() => loadFavorites());
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  useEffect(() => {
    saveFavorites(favoriteIds);
  }, [favoriteIds]);

  const addRecipe = (newRecipe: NewRecipe) => {
    const recipe: Recipe = { ...newRecipe, id: Date.now(), authorId: 1 };
    setRecipes([...recipes, recipe]);
    return recipe.id;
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
            <Route path="recipes/:id" element={<RecipeDetailPage recipes={recipes} onDelete={deleteRecipe} />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
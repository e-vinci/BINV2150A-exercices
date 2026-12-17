import { useState } from "react";
import PageLayout from "./components/PageLayout";
import RecipeList from "./components/RecipeList";
import miammiam from "./assets/miammiam.png";
import { Button, Chip, createTheme, CssBaseline, ThemeProvider, Typography } from "@mui/material";
import RecipeDetail from "./components/RecipeDetail";
import RecipeForm from "./components/RecipeForm";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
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

  const filteredRecipes = recipes.filter((recipe) => {
    const text = `${recipe.title} ${recipe.description}`.toLowerCase();
    if (!text.includes(query.toLowerCase())) return false;
    if (categoryId !== null && recipe.categoryId !== categoryId) return false;
    if (favoritesOnly && !favoriteIds.includes(recipe.id)) return false;
    return true;
  });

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

  const resetFilters = () => {
    setQuery("");
    setCategoryId(null);
    setFavoritesOnly(false);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <img src={miammiam} alt="MiamMiam" />
      <PageLayout title="MiamMiam" favoritesCount={favoriteIds.length}>
        <RecipeForm onAdd={addRecipe} />
        <SearchBar value={query} onChange={setQuery} />
        <CategoryFilter selectedId={categoryId} onSelect={setCategoryId} />
        <Chip
          label="Favoris uniquement"
          color={favoritesOnly ? "primary" : "default"}
          onClick={() => setFavoritesOnly((prev) => !prev)}
        />
        <Typography>{filteredRecipes.length} recette(s)</Typography>
        {filteredRecipes.length === 0 && (
          <>
            <Typography>Aucune recette ne correspond à votre recherche</Typography>
            <Button onClick={resetFilters}>Réinitialiser les filtres</Button>
          </>
        )}
        <RecipeList
          recipes={filteredRecipes}
          onDelete={deleteRecipe}
          favoriteIds={favoriteIds}
          onToggleFavorite={toggleFavorite}
        />
        <RecipeDetail recipe={initialRecipes[0]} />
      </PageLayout>
    </ThemeProvider>
  );
};

export default App;
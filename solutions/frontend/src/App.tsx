
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material"
import { Route, Routes } from "react-router";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import AddRecipePage from "./pages/AddRecipePage";
import RecipeDetailPage from "./pages/RecipeDetailPage";
import NotFoundPage from "./pages/NotFoundPage";
import { useSearchParams } from "react-router";
import { useFavorites } from "./hooks/useFavorites";
import { useRecipes } from "./hooks/useRecipes";
import { useDebouncedValue } from "./hooks/useDebouncedValue";
import { useCategories } from "./hooks/useCategories";
import { Alert, CircularProgress } from "@mui/material";
import { useAuth } from "./hooks/useAuth";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import EditRecipePage from "./pages/EditRecipePage";
import { useState } from "react";
import FavoritesPage from "./pages/FavoritesPage";
import MyRecipesPage from "./pages/MyRecipesPage";


const theme = createTheme({
  palette: {
    primary: { main: "#e65100" },
  },
})

const App = () => {


  const auth = useAuth();
  const isLoggedIn = auth.token !== null;
  const { favoriteIds, favoritesError, toggleFavorite, isFavorite } = useFavorites(auth.token);
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  const [searchParams, setSearchParams] = useSearchParams();



  const query = searchParams.get("search") ?? "";


  const categoryParam = searchParams.get("category");
  const categoryId =
    categoryParam !== null && !Number.isNaN(Number(categoryParam))
      ? Number(categoryParam)
      : null;

  const debouncedQuery = useDebouncedValue(query, 300);

  const { recipes, loading, error, addRecipe, updateRecipe, deleteRecipe } = useRecipes({
    search: debouncedQuery,
    categoryId,
  }, auth.token);

  const { categories } = useCategories();

  const updateFilters = (newQuery: string, newCategoryId: number | null) => {
    const params: Record<string, string> = {};
    if (newQuery !== "") params.search = newQuery;
    if (newCategoryId !== null) params.category = String(newCategoryId);
    setSearchParams(params, { replace: true });
  };

  const handleSearch = (value: string) => updateFilters(value, categoryId);
  const handleCategory = (id: number | null) => updateFilters(query, id);


  // const filteredRecipes = recipes.filter((recipe) => {
  //   const text = `${recipe.title} ${recipe.description}`.toLowerCase();
  //   if (!text.includes(debouncedQuery.toLowerCase())) return false;
  //   if (categoryId !== null && recipe.categoryId !== categoryId) return false;
  //   if (favoritesOnly && !favoriteIds.includes(recipe.id)) return false;
  //   return true;
  // });

  const filteredRecipes = favoritesOnly
    ? recipes.filter((recipe) => isFavorite(recipe.id))
    : recipes;

  const resetFilters = () => {
    // setQuery("");
    // setCategoryId(null);
    // setFavoritesOnly(false);
    setSearchParams({});
    setFavoritesOnly(false);
  };



  if (loading) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <CircularProgress />
      </ThemeProvider>
    );
  }

  if (error) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Alert severity="error">Impossible de charger les recettes : {error}</Alert>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {favoritesError && <Alert severity="error">{favoritesError}</Alert>}
      <Routes>
        <Route path="/login" element={<LoginPage onLogin={auth.login} />} />
        <Route path="/register" element={<RegisterPage onRegister={auth.register} />} />
        <Route
          path="/"
          element={<Layout title="MiamMiam" favoritesCount={favoriteIds.length}
            user={auth.user}
            isLoggedIn={isLoggedIn}
            onLogout={auth.logout} />}
        >
          <Route
            path="recipes/:id/edit"
            element={
              <EditRecipePage
                isLoggedIn={isLoggedIn}
                categories={categories}
                onUpdate={updateRecipe}
              />
            }
          />
          <Route
            index
            element={
              <HomePage
                categories={categories}
                query={query}
                debouncedQuery={debouncedQuery}
                setQuery={handleSearch}
                categoryId={categoryId}
                setCategoryId={handleCategory}
                favoritesOnly={favoritesOnly}
                setFavoritesOnly={setFavoritesOnly}
                filteredRecipes={filteredRecipes}
                resetFilters={resetFilters}
                deleteRecipe={deleteRecipe}
                favoriteIds={favoriteIds}
                toggleFavorite={toggleFavorite}
              />
            }
          />

          <Route path="recipes/new" element={<AddRecipePage isLoggedIn={isLoggedIn} addRecipe={addRecipe} categories={categories} />} />
          <Route
            path="favorites"
            element={
              <FavoritesPage
                isLoggedIn={isLoggedIn}
                recipes={recipes}
                favoriteIds={favoriteIds}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="my-recipes"
            element={
              <MyRecipesPage
                isLoggedIn={isLoggedIn}
                user={auth.user}
                favoriteIds={favoriteIds}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route path="recipes/:id" element={<RecipeDetailPage user={auth.user} onDelete={deleteRecipe} />} />
          <Route path="*" element={<NotFoundPage />} />

        </Route>
      </Routes>

    </ThemeProvider>
  );
};
export default App;








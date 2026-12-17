// SOLUTION S24 - état des séances 07 à 23 (séance 09) : thème MUI orange MiamMiam
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "./components/Layout";
import { useAuth } from "./hooks/useAuth";
// SOLUTION S24 - état des séances 07 à 23 : hooks (ViewModel) et pages ajoutés
import { useCategories } from "./hooks/useCategories";
import { useFavorites } from "./hooks/useFavorites";
import { useRecipes } from "./hooks/useRecipes";
import AddRecipePage from "./pages/AddRecipePage";
import EditRecipePage from "./pages/EditRecipePage";
import FavoritesPage from "./pages/FavoritesPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import MyRecipesPage from "./pages/MyRecipesPage";
import NotFoundPage from "./pages/NotFoundPage";
import RecipeDetailPage from "./pages/RecipeDetailPage";
import RegisterPage from "./pages/RegisterPage";

// SOLUTION S24 - état des séances 07 à 23 (séance 09)
const theme = createTheme({
  palette: {
    primary: { main: "#e65100" }, // orange MiamMiam
  },
});

const App = () => {
  const auth = useAuth();
  const isLoggedIn = auth.token !== null;
  // SOLUTION S24 - étapes 2 et 6 : chaque hook est appelé une seule fois et reçoit le token de useAuth
  const { recipes, loading, error, addRecipe, updateRecipe, deleteRecipe } = useRecipes(auth.token);
  const { categories, loading: categoriesLoading, error: categoriesError } = useCategories();
  const favorites = useFavorites(auth.token);

  // SOLUTION S24 - étape 6 : valeur dérivée ; une recette supprimée disparaît aussi des favoris affichés
  const favoriteRecipes = recipes.filter((recipe) => favorites.isFavorite(recipe.id));

  return (
    // SOLUTION S24 - état des séances 07 à 23 (séance 09) : ThemeProvider et CssBaseline
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <Layout
                user={auth.user}
                isLoggedIn={isLoggedIn}
                onLogout={auth.logout}
                favoriteCount={favoriteRecipes.length}
                favoritesError={favorites.error}
              />
            }
          >
            {/* SOLUTION S24 - état des séances 07 à 23 : la liste et ses filtres (séances 14 à 22) */}
            <Route
              index
              element={
                <HomePage
                  recipes={recipes}
                  loading={loading || categoriesLoading}
                  error={error ?? categoriesError}
                  categories={categories}
                  isLoggedIn={isLoggedIn}
                  isFavorite={favorites.isFavorite}
                  onToggleFavorite={favorites.toggleFavorite}
                />
              }
            />
            <Route path="login" element={<LoginPage onLogin={auth.login} />} />
            <Route path="register" element={<RegisterPage onRegister={auth.register} />} />
            {/* SOLUTION S24 - étape 3 : onAdd est addRecipe, qui envoie POST /recipes */}
            <Route
              path="recipes/new"
              element={
                <AddRecipePage isLoggedIn={isLoggedIn} categories={categories} onAdd={addRecipe} />
              }
            />
            {/* SOLUTION S24 - étape 4 : onDelete est deleteRecipe, qui envoie DELETE /recipes/:id */}
            <Route
              path="recipes/:id"
              element={
                <RecipeDetailPage
                  categories={categories}
                  user={auth.user}
                  isLoggedIn={isLoggedIn}
                  isFavorite={favorites.isFavorite}
                  onToggleFavorite={favorites.toggleFavorite}
                  onDelete={deleteRecipe}
                />
              }
            />
            {/* SOLUTION S24 - étape 5 : page de modification, PUT /recipes/:id */}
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
            {/* SOLUTION S24 - étape 6 : page « Mes favoris » */}
            <Route
              path="favorites"
              element={
                <FavoritesPage
                  isLoggedIn={isLoggedIn}
                  recipes={favoriteRecipes}
                  loading={loading}
                  error={error}
                  categories={categories}
                  isFavorite={favorites.isFavorite}
                  onToggleFavorite={favorites.toggleFavorite}
                />
              }
            />
            {/* SOLUTION S24 - étape 8 : page « Mes recettes » */}
            <Route
              path="my-recipes"
              element={
                <MyRecipesPage
                  isLoggedIn={isLoggedIn}
                  user={auth.user}
                  categories={categories}
                  isFavorite={favorites.isFavorite}
                  onToggleFavorite={favorites.toggleFavorite}
                />
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;

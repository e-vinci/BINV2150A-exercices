import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "./components/Layout";
// SOLUTION Context - étape 3 : App lit la session dans le contexte, useAuth n'est plus importé ici
import { useAuthContext } from "./hooks/useAuthContext";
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

// Thème MUI orange MiamMiam (séance 09)
const theme = createTheme({
  palette: {
    primary: { main: "#e65100" }, // orange MiamMiam
  },
});

const App = () => {
  // SOLUTION Context - étape 3 : le token vient du contexte ; un appel de useAuth ici créerait une deuxième session
  const { token } = useAuthContext();
  // Chaque hook est appelé une seule fois et reçoit le token de la session
  const { recipes, loading, error, addRecipe, updateRecipe, deleteRecipe } = useRecipes(token);
  const { categories, loading: categoriesLoading, error: categoriesError } = useCategories();
  const favorites = useFavorites(token);

  // Valeur dérivée ; une recette supprimée disparaît aussi des favoris affichés
  const favoriteRecipes = recipes.filter((recipe) => favorites.isFavorite(recipe.id));

  return (
    // ThemeProvider et CssBaseline (séance 09)
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          {/* SOLUTION Context - étape 3 : plus de user, isLoggedIn ni onLogout, Layout lit le contexte */}
          <Route
            path="/"
            element={<Layout favoriteCount={favoriteRecipes.length} favoritesError={favorites.error} />}
          >
            {/* La liste et ses filtres (séances 14 à 22) */}
            {/* SOLUTION Context - étape 3 : plus de prop isLoggedIn, HomePage et RecipeCard lisent le contexte */}
            <Route
              index
              element={
                <HomePage
                  recipes={recipes}
                  loading={loading || categoriesLoading}
                  error={error ?? categoriesError}
                  categories={categories}
                  isFavorite={favorites.isFavorite}
                  onToggleFavorite={favorites.toggleFavorite}
                />
              }
            />
            {/* SOLUTION Context - étape 3 : plus de onLogin ni de onRegister, les pages lisent login et register */}
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
            {/* onAdd est addRecipe, qui envoie POST /recipes */}
            {/* SOLUTION Context - étape 3 : plus de prop isLoggedIn, la page lit le token dans le contexte */}
            <Route path="recipes/new" element={<AddRecipePage categories={categories} onAdd={addRecipe} />} />
            {/* onDelete est deleteRecipe, qui envoie DELETE /recipes/:id */}
            {/* SOLUTION Context - étape 3 : plus de user ni de isLoggedIn, la page lit le contexte */}
            <Route
              path="recipes/:id"
              element={
                <RecipeDetailPage
                  categories={categories}
                  isFavorite={favorites.isFavorite}
                  onToggleFavorite={favorites.toggleFavorite}
                  onDelete={deleteRecipe}
                />
              }
            />
            {/* Page de modification, PUT /recipes/:id */}
            {/* SOLUTION Context - étape 3 : plus de prop isLoggedIn, la page lit le token dans le contexte */}
            <Route
              path="recipes/:id/edit"
              element={<EditRecipePage categories={categories} onUpdate={updateRecipe} />}
            />
            {/* Page « Mes favoris » */}
            {/* SOLUTION Context - étape 3 : plus de prop isLoggedIn, la page lit le token dans le contexte */}
            <Route
              path="favorites"
              element={
                <FavoritesPage
                  recipes={favoriteRecipes}
                  loading={loading}
                  error={error}
                  categories={categories}
                  isFavorite={favorites.isFavorite}
                  onToggleFavorite={favorites.toggleFavorite}
                />
              }
            />
            {/* Page « Mes recettes » */}
            {/* SOLUTION Context - étape 3 : plus de user ni de isLoggedIn, la page lit le contexte */}
            <Route
              path="my-recipes"
              element={
                <MyRecipesPage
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

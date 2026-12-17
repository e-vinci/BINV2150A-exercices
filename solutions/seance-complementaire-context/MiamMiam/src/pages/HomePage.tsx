// Page d'accueil du boilerplate remplacée par la liste des recettes
import FavoriteIcon from "@mui/icons-material/Favorite";
import { Alert, Box, Button, Chip, CircularProgress, Stack, Typography } from "@mui/material";
import banner from "../assets/miammiam.png";
import CategoryFilter from "../components/CategoryFilter";
import RecipeList from "../components/RecipeList";
import SearchBar from "../components/SearchBar";
import { useAuthContext } from "../hooks/useAuthContext"; // SOLUTION Context - étape 3
import { useRecipeFilters } from "../hooks/useRecipeFilters";
import type { Category } from "../models/category";
import type { Recipe } from "../models/recipe";

interface HomePageProps {
  // SOLUTION Context - étape 3 : plus de prop isLoggedIn, la page lit le token dans le contexte
  recipes: Recipe[];
  loading: boolean;
  error: string | null;
  categories: Category[];
  isFavorite: (recipeId: number) => boolean;
  onToggleFavorite: (recipeId: number) => void;
}

const HomePage = ({ recipes, loading, error, categories, isFavorite, onToggleFavorite }: HomePageProps) => {
  // Hooks au premier niveau, avant tout return conditionnel (séance 19)
  const { token } = useAuthContext(); // SOLUTION Context - étape 3
  const {
    search,
    categoryId,
    favoritesOnly,
    isSearching,
    filteredRecipes,
    setSearch,
    setCategoryId,
    setFavoritesOnly,
    resetFilters,
  } = useRecipeFilters(recipes, isFavorite);

  if (loading) return <CircularProgress />;
  if (error) return <Alert severity="error">Impossible de charger les recettes : {error}</Alert>;

  return (
    <Stack spacing={3}>
      <Box component="img" src={banner} alt="MiamMiam" sx={{ width: "100%", borderRadius: 2 }} />
      <SearchBar value={search} onChange={setSearch} />
      <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
        <CategoryFilter categories={categories} selectedId={categoryId} onSelect={setCategoryId} />
        {/* SOLUTION Context - étape 3 : token, lu dans le contexte, remplace la prop isLoggedIn */}
        {token && (
          <Chip
            icon={<FavoriteIcon />}
            label="Favoris uniquement"
            color={favoritesOnly ? "primary" : "default"}
            onClick={() => setFavoritesOnly(!favoritesOnly)}
          />
        )}
      </Stack>
      <Typography color="text.secondary">
        {isSearching ? "Recherche…" : `${filteredRecipes.length} recette(s)`}
      </Typography>
      {filteredRecipes.length === 0 ? (
        <Stack spacing={1} sx={{ alignItems: "flex-start" }}>
          <Typography>Aucune recette ne correspond à ces critères.</Typography>
          <Button variant="outlined" onClick={resetFilters}>
            Réinitialiser les filtres
          </Button>
        </Stack>
      ) : (
        // SOLUTION Context - étape 3 : plus de isLoggedIn transmis, RecipeCard lit le contexte
        <RecipeList
          recipes={filteredRecipes}
          categories={categories}
          isFavorite={isFavorite}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </Stack>
  );
};

export default HomePage;

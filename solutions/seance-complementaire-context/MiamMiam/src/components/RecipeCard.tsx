import { Button, Card, CardActions, CardContent, CardMedia, Chip, Rating, Stack, Typography } from "@mui/material";
import { Link } from "react-router";
import { useAuthContext } from "../hooks/useAuthContext"; // SOLUTION Context - étape 3
import type { Recipe } from "../models/recipe";
import FavoriteButton from "./FavoriteButton";

interface RecipeCardProps {
  // SOLUTION Context - étape 3 : plus de prop isLoggedIn, la carte lit le token dans le contexte
  recipe: Recipe;
  categoryName?: string; // absent tant que les catégories ne sont pas chargées
  isFavorite: boolean;
  onToggleFavorite: (recipeId: number) => void;
}

// SOLUTION Context - étape 3 : un corps de fonction, pour appeler useAuthContext avant le JSX
const RecipeCard = ({ recipe, categoryName, isFavorite, onToggleFavorite }: RecipeCardProps) => {
  const { token } = useAuthContext(); // SOLUTION Context - étape 3

  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      {recipe.imageUrl && <CardMedia component="img" height="180" image={recipe.imageUrl} alt={recipe.title} />}
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" component="h2">
          {recipe.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {recipe.prepTime + recipe.cookTime} min
        </Typography>
        <Rating value={recipe.difficulty} max={5} size="small" readOnly />
        <Stack direction="row" spacing={0.5} useFlexGap sx={{ flexWrap: "wrap", mt: 1 }}>
          {categoryName && <Chip label={categoryName} color="primary" size="small" />}
          {recipe.tags.map((tag) => (
            <Chip key={tag} label={tag} variant="outlined" size="small" />
          ))}
        </Stack>
      </CardContent>
      <CardActions>
        <Button size="small" component={Link} to={`/recipes/${recipe.id}`}>
          Voir la recette
        </Button>
        {/* Les favoris appartiennent à un utilisateur, le bouton n'existe que connecté */}
        {/* SOLUTION Context - étape 3 : token, lu dans le contexte, remplace la prop isLoggedIn */}
        {token && <FavoriteButton isFavorite={isFavorite} onToggle={() => onToggleFavorite(recipe.id)} />}
      </CardActions>
    </Card>
  );
};

export default RecipeCard;

// SOLUTION S24 - fichier ajouté (état du projet après les séances 07 à 23)
import { Button, Card, CardActions, CardContent, CardMedia, Chip, Rating, Stack, Typography } from "@mui/material";
import { Link } from "react-router";
import type { Recipe } from "../models/recipe";
import FavoriteButton from "./FavoriteButton";

interface RecipeCardProps {
  recipe: Recipe;
  categoryName?: string; // absent tant que les catégories ne sont pas chargées
  isLoggedIn: boolean;
  isFavorite: boolean;
  onToggleFavorite: (recipeId: number) => void;
}

const RecipeCard = ({ recipe, categoryName, isLoggedIn, isFavorite, onToggleFavorite }: RecipeCardProps) => (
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
      {/* SOLUTION S24 - étape 6 : les favoris appartiennent à un utilisateur, le bouton n'existe que connecté */}
      {isLoggedIn && <FavoriteButton isFavorite={isFavorite} onToggle={() => onToggleFavorite(recipe.id)} />}
    </CardActions>
  </Card>
);

export default RecipeCard;

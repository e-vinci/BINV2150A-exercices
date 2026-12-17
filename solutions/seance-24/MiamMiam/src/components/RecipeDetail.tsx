// SOLUTION S24 - fichier ajouté (état du projet après les séances 07 à 23)
import { Box, Button, Chip, Rating, Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import type { Recipe } from "../models/recipe";
import CookingTimer from "./CookingTimer";

interface RecipeDetailProps {
  recipe: Recipe;
  categoryName?: string;
}

const RecipeDetail = ({ recipe, categoryName }: RecipeDetailProps) => {
  // États locaux : personne d'autre n'a besoin de les connaître (séance 14)
  const [servings, setServings] = useState(recipe.servings);
  const [showSteps, setShowSteps] = useState(true);

  // Titre de l'onglet tant que la page est affichée ; le nettoyage remet celui des autres pages (séance 17)
  useEffect(() => {
    document.title = `${recipe.title} - MiamMiam`;
    return () => {
      document.title = "MiamMiam";
    };
  }, [recipe.title]);

  const ratio = servings / recipe.servings; // valeur dérivée, jamais stockée (séance 11)

  return (
    <Stack spacing={3}>
      <Typography variant="h4" component="h1">
        {recipe.title}
      </Typography>
      {recipe.imageUrl && (
        <Box
          component="img"
          src={recipe.imageUrl}
          alt={recipe.title}
          sx={{ width: "100%", maxHeight: 360, objectFit: "cover", borderRadius: 2 }}
        />
      )}
      <Typography>{recipe.description}</Typography>
      <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap", alignItems: "center" }}>
        {categoryName && <Chip label={categoryName} color="primary" />}
        {recipe.tags.map((tag) => (
          <Chip key={tag} label={tag} variant="outlined" />
        ))}
        <Rating value={recipe.difficulty} max={5} readOnly />
      </Stack>
      <Typography color="text.secondary">
        Préparation : {recipe.prepTime} min · Cuisson : {recipe.cookTime} min
      </Typography>

      <Box>
        <Typography variant="h5" component="h2">
          Ingrédients
        </Typography>
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <Button onClick={() => setServings((prev) => prev - 1)} disabled={servings <= 1} aria-label="Une portion de moins">
            −
          </Button>
          <Typography>{servings} portion(s)</Typography>
          <Button onClick={() => setServings((prev) => prev + 1)} aria-label="Une portion de plus">
            +
          </Button>
        </Stack>
        <ul>
          {/* Index comme key : cette liste ne change jamais d'ordre ni de taille (séance 10) */}
          {recipe.ingredients.map((ingredient, index) => (
            <li key={index}>
              {Math.round(ingredient.quantity * ratio * 10) / 10} {ingredient.unit} {ingredient.name}
            </li>
          ))}
        </ul>
      </Box>

      <Box>
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography variant="h5" component="h2">
            Étapes
          </Typography>
          <Button onClick={() => setShowSteps((prev) => !prev)}>{showSteps ? "Masquer" : "Afficher"}</Button>
        </Stack>
        {showSteps && (
          <ol>
            {recipe.steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        )}
      </Box>

      {recipe.cookTime > 0 && <CookingTimer minutes={recipe.cookTime} />}
    </Stack>
  );
};

export default RecipeDetail;

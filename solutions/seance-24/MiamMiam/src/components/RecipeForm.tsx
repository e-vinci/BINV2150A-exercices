// SOLUTION S24 - fichier ajouté (état du projet après les séances 07 à 23)
import AddIcon from "@mui/icons-material/Add";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import DeleteIcon from "@mui/icons-material/Delete";
import {
  Box,
  Button,
  FormHelperText,
  IconButton,
  MenuItem,
  Rating,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useState, type ChangeEvent, type ReactNode, type SubmitEvent } from "react";
import type { Category } from "../models/category";
import type { NewRecipe } from "../models/recipe";
import type { IngredientField, RecipeFormData, RecipeFormErrors } from "../models/recipeForm";
import { getRecipeFormErrors, toNewRecipe } from "../utils/recipeForm";

// SOLUTION S24 - étape 5 : le formulaire est contrôlé par la page, qui fournit les valeurs de départ :
// le brouillon pour l'ajout, la recette existante pour la modification
interface RecipeFormProps {
  categories: Category[];
  form: RecipeFormData;
  onChange: (form: RecipeFormData) => void;
  onSubmit: (recipe: NewRecipe) => void;
  submitLabel: string;
  children?: ReactNode; // boutons supplémentaires, à côté du bouton d'envoi
}

const RecipeForm = ({ categories, form, onChange, onSubmit, submitLabel, children }: RecipeFormProps) => {
  const [submitted, setSubmitted] = useState(false);

  const errors = getRecipeFormErrors(form);
  const isValid = Object.values(errors).every((message) => message === undefined);

  // Les erreurs ne s'affichent qu'après une première tentative de soumission (séance 12)
  const messageOf = (field: keyof RecipeFormErrors) => (submitted ? errors[field] : undefined);
  const errorProps = (field: keyof RecipeFormErrors) => ({
    error: messageOf(field) !== undefined,
    helperText: messageOf(field),
  });

  // Jamais de mutation : chaque modification produit un nouvel objet formulaire (séance 13)
  const update = (changes: Partial<RecipeFormData>) => onChange({ ...form, ...changes });

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    update({ [event.target.name]: event.target.value });

  const addIngredient = () =>
    update({ ingredients: [...form.ingredients, { key: Date.now(), name: "", quantity: "", unit: "g" }] });
  const removeIngredient = (key: number) =>
    update({ ingredients: form.ingredients.filter((ingredient) => ingredient.key !== key) });
  const updateIngredient = (key: number, field: IngredientField, value: string) =>
    update({
      ingredients: form.ingredients.map((ingredient) =>
        ingredient.key === key ? { ...ingredient, [field]: value } : ingredient,
      ),
    });

  const addStep = () => update({ steps: [...form.steps, { key: Date.now(), text: "" }] });
  const removeStep = (key: number) => update({ steps: form.steps.filter((step) => step.key !== key) });
  const updateStep = (key: number, text: string) =>
    update({ steps: form.steps.map((step) => (step.key === key ? { ...step, text } : step)) });
  // with() renvoie une copie du tableau avec un élément remplacé : les deux étapes sont échangées sans mutation
  const moveStep = (index: number, offset: -1 | 1) =>
    update({ steps: form.steps.with(index, form.steps[index + offset]).with(index + offset, form.steps[index]) });

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    if (!isValid) return;
    onSubmit(toNewRecipe(form));
  };

  return (
    // noValidate : la validation est la nôtre ; required n'ajoute que l'astérisque des champs obligatoires
    <Stack component="form" spacing={2} onSubmit={handleSubmit} noValidate>
      <TextField label="Titre" name="title" value={form.title} onChange={handleChange} required {...errorProps("title")} />
      <TextField
        label="Description"
        name="description"
        value={form.description}
        onChange={handleChange}
        multiline
        rows={3}
      />
      <TextField label="URL de l'image" name="imageUrl" value={form.imageUrl} onChange={handleChange} />
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
        <TextField
          label="Préparation (min)"
          name="prepTime"
          type="number"
          value={form.prepTime}
          onChange={handleChange}
          required
          {...errorProps("prepTime")}
        />
        <TextField
          label="Cuisson (min)"
          name="cookTime"
          type="number"
          value={form.cookTime}
          onChange={handleChange}
          required
          {...errorProps("cookTime")}
        />
        <TextField
          label="Portions"
          name="servings"
          type="number"
          value={form.servings}
          onChange={handleChange}
          required
          {...errorProps("servings")}
        />
      </Stack>
      <TextField
        select
        label="Catégorie"
        name="categoryId"
        value={form.categoryId}
        onChange={handleChange}
        required
        {...errorProps("categoryId")}
      >
        {categories.map((category) => (
          <MenuItem key={category.id} value={String(category.id)}>
            {category.name}
          </MenuItem>
        ))}
      </TextField>
      <Box>
        <Typography component="legend">Difficulté</Typography>
        {/* La nouvelle valeur vaut null quand l'utilisateur efface la note */}
        <Rating
          name="difficulty"
          value={form.difficulty}
          max={5}
          onChange={(_event, value) => update({ difficulty: value ?? 0 })}
        />
        {messageOf("difficulty") && <FormHelperText error>{messageOf("difficulty")}</FormHelperText>}
      </Box>

      <Box>
        <Typography variant="h6" component="h2">
          Ingrédients
        </Typography>
        <Stack spacing={1}>
          {form.ingredients.map((ingredient) => (
            <Stack key={ingredient.key} direction="row" spacing={1}>
              <TextField
                label="Ingrédient"
                value={ingredient.name}
                onChange={(event) => updateIngredient(ingredient.key, "name", event.target.value)}
                sx={{ flexGrow: 1 }}
              />
              <TextField
                label="Quantité"
                type="number"
                value={ingredient.quantity}
                onChange={(event) => updateIngredient(ingredient.key, "quantity", event.target.value)}
                sx={{ width: 120 }}
              />
              <TextField
                label="Unité"
                value={ingredient.unit}
                onChange={(event) => updateIngredient(ingredient.key, "unit", event.target.value)}
                sx={{ width: 120 }}
              />
              <IconButton onClick={() => removeIngredient(ingredient.key)} aria-label="Retirer l'ingrédient">
                <DeleteIcon />
              </IconButton>
            </Stack>
          ))}
        </Stack>
        {messageOf("ingredients") && <FormHelperText error>{messageOf("ingredients")}</FormHelperText>}
        <Button startIcon={<AddIcon />} onClick={addIngredient}>
          Ajouter un ingrédient
        </Button>
      </Box>

      <Box>
        <Typography variant="h6" component="h2">
          Étapes
        </Typography>
        <Stack spacing={1}>
          {form.steps.map((step, index) => (
            <Stack key={step.key} direction="row" spacing={1} sx={{ alignItems: "flex-start" }}>
              <TextField
                label={`Étape ${index + 1}`}
                value={step.text}
                onChange={(event) => updateStep(step.key, event.target.value)}
                multiline
                minRows={2}
                fullWidth
              />
              <IconButton onClick={() => moveStep(index, -1)} disabled={index === 0} aria-label="Monter l'étape">
                <ArrowUpwardIcon />
              </IconButton>
              <IconButton
                onClick={() => moveStep(index, 1)}
                disabled={index === form.steps.length - 1}
                aria-label="Descendre l'étape"
              >
                <ArrowDownwardIcon />
              </IconButton>
              <IconButton onClick={() => removeStep(step.key)} aria-label="Retirer l'étape">
                <DeleteIcon />
              </IconButton>
            </Stack>
          ))}
        </Stack>
        {messageOf("steps") && <FormHelperText error>{messageOf("steps")}</FormHelperText>}
        <Button startIcon={<AddIcon />} onClick={addStep}>
          Ajouter une étape
        </Button>
      </Box>

      <Stack direction="row" spacing={1}>
        <Button type="submit" variant="contained">
          {submitLabel}
        </Button>
        {children}
      </Stack>
    </Stack>
  );
};

export default RecipeForm;

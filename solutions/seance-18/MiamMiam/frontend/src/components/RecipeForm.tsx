import { useEffect, useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import { Button, IconButton, MenuItem, Rating, Stack, TextField, Typography } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import { categories } from "../data/categories";
import type { NewRecipe } from "../models/recipe";

interface RecipeFormData {
  title: string;
  description: string;
  imageUrl: string;
  prepTime: string;
  cookTime: string;
  servings: string;
  difficulty: number;
  categoryId: string;
}

interface IngredientInput {
  key: number;
  name: string;
  quantity: string;
  unit: string;
}

type IngredientField = "name" | "quantity" | "unit";

interface StepInput {
  key: number;
  text: string;
}

interface RecipeDraft {
  form: RecipeFormData;
  ingredients: IngredientInput[];
  steps: StepInput[];
}

const initialForm: RecipeFormData = {
  title: "",
  description: "",
  imageUrl: "",
  prepTime: "",
  cookTime: "",
  servings: "",
  difficulty: 1,
  categoryId: "",
};

// sessionStorage plutôt que localStorage : le brouillon concerne seulement cet onglet et n'a pas besoin de survivre à sa fermeture
const DRAFT_KEY = "miammiam.recipeDraft";

const isRecipeFormData = (value: unknown): value is RecipeFormData => {
  if (typeof value !== "object" || value === null) return false;
  const form = value as RecipeFormData;
  return (
    typeof form.title === "string" &&
    typeof form.description === "string" &&
    typeof form.imageUrl === "string" &&
    typeof form.prepTime === "string" &&
    typeof form.cookTime === "string" &&
    typeof form.servings === "string" &&
    typeof form.difficulty === "number" &&
    typeof form.categoryId === "string"
  );
};

const isIngredientInput = (value: unknown): value is IngredientInput => {
  if (typeof value !== "object" || value === null) return false;
  const ingredient = value as IngredientInput;
  return (
    typeof ingredient.key === "number" &&
    typeof ingredient.name === "string" &&
    typeof ingredient.quantity === "string" &&
    typeof ingredient.unit === "string"
  );
};

const isStepInput = (value: unknown): value is StepInput => {
  if (typeof value !== "object" || value === null) return false;
  const step = value as StepInput;
  return typeof step.key === "number" && typeof step.text === "string";
};

const isRecipeDraft = (value: unknown): value is RecipeDraft => {
  if (typeof value !== "object" || value === null) return false;
  const draft = value as RecipeDraft;
  return (
    isRecipeFormData(draft.form) &&
    Array.isArray(draft.ingredients) &&
    draft.ingredients.every(isIngredientInput) &&
    Array.isArray(draft.steps) &&
    draft.steps.every(isStepInput)
  );
};

const loadDraft = (): RecipeDraft | null => {
  try {
    const stored = sessionStorage.getItem(DRAFT_KEY);
    const parsed: unknown = stored ? JSON.parse(stored) : null;
    return isRecipeDraft(parsed) ? parsed : null;
  } catch {
    return null;
  }
};

interface RecipeFormProps {
  onAdd: (recipe: NewRecipe) => void;
}

const RecipeForm = ({ onAdd }: RecipeFormProps) => {
  const [form, setForm] = useState<RecipeFormData>(() => loadDraft()?.form ?? initialForm);
  const [ingredients, setIngredients] = useState<IngredientInput[]>(() => loadDraft()?.ingredients ?? []);
  const [steps, setSteps] = useState<StepInput[]>(() => loadDraft()?.steps ?? []);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ form, ingredients, steps }));
  }, [form, ingredients, steps]);

  const titleError = form.title.trim().length < 3;
  const prepTimeError = form.prepTime === "" || Number(form.prepTime) < 0;
  const cookTimeError = form.cookTime === "" || Number(form.cookTime) < 0;
  const servingsError = Number(form.servings) < 1;
  const categoryError = form.categoryId === "";
  const ingredientsError = ingredients.filter((ingredient) => ingredient.name.trim() !== "" && Number(ingredient.quantity) > 0).length === 0;
  const stepsError = steps.filter((step) => step.text.trim() !== "").length === 0;
  const isValid = !titleError && !prepTimeError && !cookTimeError && !servingsError && !categoryError && !ingredientsError && !stepsError;

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  };

  const addIngredient = () =>
    setIngredients([...ingredients, { key: Date.now(), name: "", quantity: "", unit: "g" }]);
  const removeIngredient = (key: number) =>
    setIngredients(ingredients.filter((ingredient) => ingredient.key !== key));

  const updateIngredient = (key: number, field: IngredientField, value: string) =>
    setIngredients(
      ingredients.map((ingredient) =>
        ingredient.key === key ? { ...ingredient, [field]: value } : ingredient
      )
    );

  const addStep = () => setSteps([...steps, { key: Date.now(), text: "" }]);
  const removeStep = (key: number) => setSteps(steps.filter((step) => step.key !== key));

  const updateStep = (key: number, text: string) =>
    setSteps(steps.map((step) => (step.key === key ? { ...step, text } : step)));

  const moveStep = (index: number, newIndex: number) =>
    setSteps(
      steps.map((step, i) => {
        if (i === index) return steps[newIndex];
        if (i === newIndex) return steps[index];
        return step;
      })
    );

  const clearDraft = () => {
    sessionStorage.removeItem(DRAFT_KEY);
    setForm(initialForm);
    setIngredients([]);
    setSteps([]);
    setSubmitted(false);
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    if (!isValid) return;
    const newRecipe: NewRecipe = {
      ...form,
      prepTime: Number(form.prepTime),
      cookTime: Number(form.cookTime),
      servings: Number(form.servings),
      categoryId: Number(form.categoryId),
      tags: [],
      ingredients: ingredients.map((ingredient) => ({
        name: ingredient.name,
        quantity: Number(ingredient.quantity),
        unit: ingredient.unit,
      })),
      steps: steps.map((step) => step.text),
    };
    onAdd(newRecipe);
    sessionStorage.removeItem(DRAFT_KEY);
    setForm(initialForm);
    setIngredients([]);
    setSteps([]);
    setSubmitted(false);
  };

  return (
    <Stack component="form" spacing={2} onSubmit={handleSubmit}>
      <TextField
        label="Titre"
        name="title"
        value={form.title}
        onChange={handleChange}
        error={submitted && titleError}
        helperText={submitted && titleError ? "Au moins 3 caractères" : ""}
      />
      <TextField
        label="Description"
        name="description"
        value={form.description}
        onChange={handleChange}
        multiline
        rows={3}
      />
      <TextField label="URL de l'image" name="imageUrl" value={form.imageUrl} onChange={handleChange} />
      <TextField
        label="Préparation (min)"
        name="prepTime"
        type="number"
        value={form.prepTime}
        onChange={handleChange}
        error={submitted && prepTimeError}
        helperText={submitted && prepTimeError ? "Temps positif ou nul" : ""}
      />
      <TextField
        label="Cuisson (min)"
        name="cookTime"
        type="number"
        value={form.cookTime}
        onChange={handleChange}
        error={submitted && cookTimeError}
        helperText={submitted && cookTimeError ? "Temps positif ou nul (0 si pas de cuisson)" : ""}
      />
      <TextField
        label="Portions"
        name="servings"
        type="number"
        value={form.servings}
        onChange={handleChange}
        error={submitted && servingsError}
        helperText={submitted && servingsError ? "Au moins 1 portion" : ""}
      />
      <Typography>Difficulté</Typography>
      <Rating
        value={form.difficulty}
        onChange={(_event, newValue) => {
          if (newValue !== null) {
            setForm({ ...form, difficulty: newValue });
          }
        }}
      />
      <TextField
        select
        label="Catégorie"
        name="categoryId"
        value={form.categoryId}
        onChange={handleChange}
        error={submitted && categoryError}
        helperText={submitted && categoryError ? "Choisissez une catégorie" : ""}
      >
        {categories.map((category) => (
          <MenuItem key={category.id} value={String(category.id)}>
            {category.name}
          </MenuItem>
        ))}
      </TextField>
      <Typography>Ingrédients</Typography>
      {ingredients.map((ingredient) => (
        <Stack key={ingredient.key} direction="row" spacing={1}>
          <TextField
            label="Ingrédient"
            value={ingredient.name}
            onChange={(e) => updateIngredient(ingredient.key, "name", e.target.value)}
          />
          <TextField
            label="Quantité" type="number"
            value={ingredient.quantity}
            onChange={(e) => updateIngredient(ingredient.key, "quantity", e.target.value)}
          />
          <TextField
            label="Unité"
            value={ingredient.unit}
            onChange={(e) => updateIngredient(ingredient.key, "unit", e.target.value)}
          />
          <IconButton onClick={() => removeIngredient(ingredient.key)} aria-label="Retirer">
            <DeleteIcon />
          </IconButton>
        </Stack>
      ))}
      <Button onClick={addIngredient}>Ajouter un ingrédient</Button>
      {submitted && ingredientsError && (
        <Typography color="error">Au moins un ingrédient avec un nom et une quantité positive</Typography>
      )}
      <Typography>Étapes</Typography>
      {steps.map((step, index) => (
        <Stack key={step.key} direction="row" spacing={1}>
          <TextField
            label="Étape"
            value={step.text}
            onChange={(e) => updateStep(step.key, e.target.value)}
            multiline
          />
          <IconButton onClick={() => moveStep(index, index - 1)} disabled={index === 0} aria-label="Monter">
            <ArrowUpwardIcon />
          </IconButton>
          <IconButton onClick={() => moveStep(index, index + 1)} disabled={index === steps.length - 1} aria-label="Descendre">
            <ArrowDownwardIcon />
          </IconButton>
          <IconButton onClick={() => removeStep(step.key)} aria-label="Retirer">
            <DeleteIcon />
          </IconButton>
        </Stack>
      ))}
      <Button onClick={addStep}>Ajouter une étape</Button>
      {submitted && stepsError && (
        <Typography color="error">Au moins une étape non vide</Typography>
      )}
      <Button type="submit" variant="contained">
        Créer la recette
      </Button>
      <Button onClick={clearDraft}>Effacer le brouillon</Button>
    </Stack>
  );
};

export default RecipeForm;
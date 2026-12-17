import { useEffect, useState } from "react";
import type { IngredientInput, NewRecipe, Recipe, RecipeFormData, StepInput } from "../models/recipe";
import { clearDraft, loadDraft, saveDraft } from "../utils/storage";
import type { ChangeEvent, SubmitEvent } from "react";

type IngredientField = "name" | "quantity" | "unit";

const initialForm: RecipeFormData = {
    title: "",
    description: "",
    imageUrl: "",
    prepTime: "",
    cookTime: "",
    servings: "",
    difficulty: 0,
    categoryId: "",
}

const recipeToDraft = (recipe: Recipe) => ({
  form: {
    title: recipe.title,
    description: recipe.description,
    imageUrl: recipe.imageUrl,
    prepTime: String(recipe.prepTime),
    cookTime: String(recipe.cookTime),
    servings: String(recipe.servings),
    difficulty: recipe.difficulty,
    categoryId: String(recipe.categoryId),
  } as RecipeFormData,
  ingredients: recipe.ingredients.map((ingredient, index) => ({
    key: index,
    name: ingredient.name,
    quantity: String(ingredient.quantity),
    unit: ingredient.unit,
  })) as IngredientInput[],
  steps: recipe.steps.map((text, index) => ({ key: index, text })) as StepInput[],
});


export const useRecipeDraft = (onSubmit : (recipe: NewRecipe) => Promise<void>,recipe?: Recipe) =>{
    // const [ingredients, setIngredients] = useState<IngredientInput[]>(() => loadDraft()?.ingredients ?? []);
    // const [form, setForm] = useState<RecipeFormData>(() => loadDraft()?.form ?? initialForm);
    // const [steps, setSteps] = useState<StepInput[]>(() => loadDraft()?.steps ?? []);

    const isEditing = recipe !== undefined;

  const [form, setForm] = useState<RecipeFormData>(() =>
    recipe ? recipeToDraft(recipe).form : loadDraft()?.form ?? initialForm
  );
  const [ingredients, setIngredients] = useState<IngredientInput[]>(() =>
    recipe ? recipeToDraft(recipe).ingredients : loadDraft()?.ingredients ?? []
  );
  const [steps, setSteps] = useState<StepInput[]>(() =>
    recipe ? recipeToDraft(recipe).steps : loadDraft()?.steps ?? []);


    const [submitted, setSubmitted] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);



    useEffect(() => {
        if (isEditing) return;
        saveDraft({ form, ingredients, steps });
    }, [isEditing, form, ingredients, steps]);

    

    const addStep = () =>
        setSteps([...steps, { key: Date.now(), text: "" }]);


    const removeStep = (key: number) =>
        setSteps(steps.filter((step => step.key !== key)));


    const updateStep = (key: number, text: string) =>
        setSteps(
            steps.map((step) =>
                step.key === key ? { ...step, text } : step)
        );

    const moveStep = (index: number, offset: -1 | 1) => {
        const target = index + offset;
        if (target < 0 || target >= steps.length) return;

        const copy = [...steps];
        [copy[index], copy[target]] = [copy[target], copy[index]];
        setSteps(copy);
    };

    const addIngredient = () =>
        setIngredients([...ingredients, { key: Date.now(), name: "", quantity: "", unit: "" }]);


    const removeIngredient = (key: number) =>
        setIngredients(ingredients.filter((ingredient) => ingredient.key !== key));


    const updateIngredient = (key: number, field: IngredientField, value: string) =>
        setIngredients(
            ingredients.map((ingredient) =>
                ingredient.key === key ? { ...ingredient, [field]: value } : ingredient)
        );

    const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = event.target;
        setForm({ ...form, [name]: value })
    };

    const titleError = form.title.trim().length < 3;
    const prepTimeError = form.prepTime === "" || Number(form.prepTime) < 0;
    const cookTimeError = form.cookTime === "" || Number(form.cookTime) < 0;
    const servingsError = form.servings === "" || Number(form.servings) < 1;
    const categoryError = form.categoryId === "";

    const validIngredients = ingredients.filter(
        (ingredients) => ingredients.name.trim() !== "" && Number(ingredients.quantity) > 0
    )
    const ingredientsError = validIngredients.length === 0;

    const stepsError = !steps.some((step) => step.text.trim() !== "");

    const isValid =
        !titleError && !prepTimeError && !cookTimeError && !servingsError && !categoryError && !ingredientsError && !stepsError;

    const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        setSubmitError(null);
        setSubmitted(true);
        if (!isValid) return;

        try{
            await onSubmit({
            title: form.title.trim(),
            description: form.description,
            imageUrl: form.imageUrl,
            difficulty: form.difficulty,
            categoryId: Number(form.categoryId),
            prepTime: Number(form.prepTime),
            cookTime: Number(form.cookTime),
            servings: Number(form.servings),
            ingredients: validIngredients.map(({ name, quantity, unit }) => ({
                name: name.trim(),
                quantity: Number(quantity),
                unit,
            })),
            steps: steps
                .map((step) => step.text.trim())
                .filter((text) => text !== ""),
            tags: recipe?.tags ??[],
        });


        if (!isEditing) {
        setForm(initialForm);
        setIngredients([]);
        setSteps([]);
        setSubmitted(false);
        clearDraft(); 
        }
        }catch (err){
           setSubmitError(err instanceof Error ? err.message : "Impossible d'enregistrer la recette. Réessayez."); 
        }
        

    }

    const handleClearDraft = () => {
        clearDraft();              // vide le stockage
        setForm(initialForm);      // remet l'écran à zéro
        setIngredients([]);
        setSteps([]);
        setSubmitted(false);       // cache les messages d'erreur éventuels
    };


    return {handleSubmit,submitted,submitError,form,handleChange,titleError,setForm,
        categoryError,prepTimeError,cookTimeError,
        servingsError,ingredients,updateIngredient,removeIngredient,ingredientsError, 
        addIngredient,steps, addStep,moveStep ,removeStep, 
        updateStep, stepsError, handleClearDraft}
}



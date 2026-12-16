import { useNavigate } from "react-router";
import RecipeForm from "../components/RecipeForm";
import type { NewRecipe } from "../models/recipe";
import { Alert, Button, Stack } from "@mui/material";
import type { Category } from "../models/category";
import { useState } from "react";

export interface AddRecipePageProps {
    addRecipe : (newRecipe : NewRecipe) =>Promise<number>,
    categories : Category[]
};

const AddRecipePage =({addRecipe,categories}:AddRecipePageProps) => {
    const navigate = useNavigate();
    const [error,setError] = useState<string|null>(null);
    
    const handleSubmit = async (newRecipe : NewRecipe) => {
    try {
        const id = await addRecipe(newRecipe);
        navigate(`/recipes/${id}`);
    }catch (err) {
        setError(err instanceof Error ? err.message : "Erreur inconnue");
    }

    }
    return(
        <Stack>
            <RecipeForm onAdd={handleSubmit} categories={categories}/>
            {error && <Alert severity="error">{error}</Alert>}
            <Button onClick={()=>navigate(-1)} variant="outlined">Annuler</Button>
        </Stack>
          
    )

};
export default AddRecipePage;
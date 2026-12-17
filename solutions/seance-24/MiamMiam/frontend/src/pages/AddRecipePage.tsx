import { Navigate, useNavigate } from "react-router";
import RecipeForm from "../components/RecipeForm";
import type { NewRecipe, Recipe } from "../models/recipe";
import { Alert, Button, Stack } from "@mui/material";
import type { Category } from "../models/category";
import { useState } from "react";

export interface AddRecipePageProps {
    addRecipe : (newRecipe : NewRecipe) =>Promise<Recipe>,
    categories : Category[],
    isLoggin : boolean
};

const AddRecipePage =({addRecipe,categories,isLoggin}:AddRecipePageProps) => {
    const navigate = useNavigate();
    const [error,setError] = useState<string|null>(null);
    
    const handleSubmit = async (newRecipe : NewRecipe) => {
    try {
        const recipe = await addRecipe(newRecipe);
        navigate(`/recipes/${recipe.id}`);
    }catch (err) {
        setError(err instanceof Error ? err.message : "Erreur inconnue");
    }
    }
    if (!isLoggin){
        return(
            <Navigate to="/login" replace/>
        )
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
import { useNavigate } from "react-router";
import RecipeForm from "../components/RecipeForm";
import type { NewRecipe } from "../models/recipe";
import { Button, Stack } from "@mui/material";
import type { Category } from "../models/category";

export interface AddRecipePageProps {
    addRecipe : (newRecipe : NewRecipe) =>Promise<number>,
    categories : Category[]
};

const AddRecipePage =({addRecipe,categories}:AddRecipePageProps) => {
    const navigate = useNavigate();

    const handleSubmit = async (newRecipe : NewRecipe) => {
    const id = await addRecipe(newRecipe);
    navigate(`/recipes/${id}`);
    }
    return(
        <Stack>
            <RecipeForm onAdd={handleSubmit} categories={categories}/>
            <Button onClick={()=>navigate(-1)} variant="outlined">Annuler</Button>
        </Stack>
          

    )

};
export default AddRecipePage;
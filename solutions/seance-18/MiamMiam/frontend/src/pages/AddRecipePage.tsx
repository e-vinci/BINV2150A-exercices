import { useNavigate } from "react-router";
import RecipeForm from "../components/RecipeForm";
import type { NewRecipe } from "../models/recipe";
import { Button, Stack } from "@mui/material";

export interface AddRecipePageProps {
    addRecipe : (newRecipe : NewRecipe) =>number
};

const AddRecipePage = ({addRecipe}:AddRecipePageProps) => {
    const navigate = useNavigate();
    const handleSubmit = (newRecipe : NewRecipe) => {
    const id = addRecipe(newRecipe);
    navigate(`/recipes/${id}`);

    }
    return(
        <Stack>
            <RecipeForm onAdd={handleSubmit}/>
            <Button onClick={()=>navigate(-1)} variant="outlined">Annuler</Button>
        </Stack>
          

    )

};
export default AddRecipePage;
import { useNavigate } from "react-router";
import RecipeForm from "../components/RecipeForm";
import type { NewRecipe } from "../models/recipe";
import { Button } from "@mui/material";
import type { Category } from "../models/category";

interface AddRecipePageProps {
    addRecipe: (newRecipe: NewRecipe) => Promise<number>;
    categories: Category[];
};

const AddRecipePage = ({ addRecipe,categories }: AddRecipePageProps) => {
    const navigate = useNavigate();

    const handleAdd = async (newRecipe: NewRecipe): Promise<number> => {
        const id = await addRecipe(newRecipe);
        navigate(`/recipes/${id}`);
        return id;
    }
    return <>
        <RecipeForm onAdd={handleAdd} categories={categories} />
        <Button onClick = {() => navigate(-1)}>Annuler</Button>
    </>
}

export default AddRecipePage


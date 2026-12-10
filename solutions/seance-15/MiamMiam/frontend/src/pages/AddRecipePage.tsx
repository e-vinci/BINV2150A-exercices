import RecipeForm from "../components/RecipeForm";
import type { NewRecipe } from "../models/recipe";

export interface AddRecipePageProps {
    addRecipe : (newRecipe : NewRecipe) =>void
};

const AddRecipePage = ({addRecipe}:AddRecipePageProps) => {
    return(
          <RecipeForm onAdd={addRecipe}/>

    )

};
export default AddRecipePage;
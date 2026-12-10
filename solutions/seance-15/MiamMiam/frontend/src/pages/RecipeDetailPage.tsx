import RecipeDetail from "../components/RecipeDetail";
import type { Recipe } from "../models/recipe";

export interface RecipeDetailPageProps {
    recipes : Recipe[]
};

const RecipeDetailPage = ({recipes}:RecipeDetailPageProps) =>{
    return(
        <RecipeDetail recipe={recipes[0]} />
        
    )
};
export default RecipeDetailPage;
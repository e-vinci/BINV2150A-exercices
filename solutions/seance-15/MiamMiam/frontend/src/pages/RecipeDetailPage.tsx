import RecipeDetail from "../components/RecipeDetail";
import type { Recipe } from "../models/recipe";

interface RecipeDetailPageProps {
  recipes: Recipe[];
}

const RecipeDetailPage = ({ recipes }: RecipeDetailPageProps) => {
  return <RecipeDetail recipe={recipes[0]} />;
};

export default RecipeDetailPage;
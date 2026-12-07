import { Grid} from "@mui/material";
import RecipeCard from "./RecipeCard"
import type { Recipe } from "../models/recipe";

export interface RecipeListProps {
    recipes : Recipe[],
    onDelete : (id : number) => void
    favorites : number[],
    toggleFavorite : (id : number) =>void
}
const RecipeList = ({recipes,onDelete,favorites,toggleFavorite}:RecipeListProps) =>{
    return (
        <Grid container spacing={2}>
            {recipes.map((r)=>(
                <Grid key={r.id} size={{xs:12, sm:6, md:4}}>
                <RecipeCard recipe={r} onDelete={onDelete} favorites={favorites} toggleFavorite={toggleFavorite} />
                </Grid>
            ))}
        </Grid>
    )
}

export default RecipeList;
import { Grid} from "@mui/material";
import RecipeCard from "./RecipeCard"
import type { Recipe } from "../models/recipe";
import type { Category } from "../models/category";

export interface RecipeListProps {
    recipes : Recipe[],
    toggleFavorite : (id : number) =>void,
    isFavorite : (id:number)=>boolean,
    categories : Category[]
}
const RecipeList = ({recipes,toggleFavorite,isFavorite,categories}:RecipeListProps) =>{
    return (
        <Grid container spacing={2}>
            {recipes.map((r)=>(
                <Grid key={r.id} size={{xs:12, sm:6, md:4}}>
                <RecipeCard recipe={r} isFavorite={isFavorite} toggleFavorite={toggleFavorite} categories={categories} />
                </Grid>
            ))}
        </Grid>
    )
}

export default RecipeList;
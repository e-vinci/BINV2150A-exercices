import { Link, useNavigate, useParams } from "react-router";
import RecipeDetail from "../components/RecipeDetail";
import type { Recipe } from "../models/recipe";
import { Button, Stack, Typography } from "@mui/material";
import { useEffect } from "react";
import CookingTimer from "../components/CookingTimer";

export interface RecipeDetailPageProps {
    recipes : Recipe[],
    deleteRecipe : (id : number) => void
};

const RecipeDetailPage = ({recipes, deleteRecipe}:RecipeDetailPageProps) =>{
    const {id} = useParams();
    const navigate = useNavigate();
    const recipe = recipes.find((r)=>r.id===Number(id));
    const handleDelete = ()=> {
        deleteRecipe(Number(id));
        navigate("/",{replace:true})
    }

    useEffect(()=> {
        document.title =  recipe ?`${recipe?.title} - MiamMiam` : "MiamMiam";
         return () => {
            document.title = "MiamMiam";
        };
    },[recipe]);

    
    return (
    <Stack>
        
        {recipe ? 
        <> 
        <Button variant="outlined" onClick={()=>navigate(-1)}>Retour</Button>
        <RecipeDetail recipe={recipe}/>
        <CookingTimer cookTime={recipe.cookTime}/>
        <Button size="small" onClick={()=>handleDelete()}>Supprimer la recette</Button>
         </> :
        <> 
    <Typography>Aucune recette trouvée </Typography>
    <Button component={Link} to="/">Retour aux recettes</Button> 
    </>
    }
    </Stack>

    )
        
    
};
export default RecipeDetailPage;
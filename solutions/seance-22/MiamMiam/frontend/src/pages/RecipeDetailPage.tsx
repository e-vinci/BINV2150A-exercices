import { Link, useNavigate, useParams } from "react-router";
import RecipeDetail from "../components/RecipeDetail";
import type { Recipe } from "../models/recipe";
import { Alert, Button, CircularProgress, Stack} from "@mui/material";
import { useEffect, useState } from "react";
import CookingTimer from "../components/CookingTimer";
import { getRecipe } from "../services/recipes.service";

export interface RecipeDetailPageProps {
    deleteRecipe : (id : number) => Promise<void>};

const RecipeDetailPage = ({deleteRecipe}:RecipeDetailPageProps) =>{
    const {id} = useParams();
    const navigate = useNavigate();
    const [recipe,setRecipe] = useState<Recipe|null>(null);
    const [error,setError] = useState<string|null>(null);
    const [loading,setLoading] = useState(true);

    useEffect(()=>{
        getRecipe(Number(id)).then((data)=>setRecipe(data))
        .catch((err:unknown)=>setError(err instanceof Error ? err.message : "Erreur inconnue"))
        .finally(()=>setLoading(false))
    },[id])


    const handleDelete = async ()=> {
        try{
            await deleteRecipe(Number(id));
            navigate("/",{replace:true})
       } catch {
        setError("La suppression a échoué");
       }
    }

    useEffect(()=> {
        document.title =  recipe ?`${recipe?.title} - MiamMiam` : "MiamMiam";
         return () => {
            document.title = "MiamMiam";
        };
    },[recipe]);

     if(loading) return <CircularProgress/>
        if (error) return <Alert severity="error">Recette introuvable : {error}</Alert>
    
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
    <Button component={Link} to="/">Retour aux recettes</Button> 
    </>
    }
    </Stack>

    )
        
    
};
export default RecipeDetailPage;
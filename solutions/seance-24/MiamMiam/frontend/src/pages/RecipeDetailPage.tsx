import { Link, useNavigate, useParams } from "react-router";
import RecipeDetail from "../components/RecipeDetail";
import type { Recipe } from "../models/recipe";
import { Alert, Button, CircularProgress, Stack} from "@mui/material";
import { useEffect, useState } from "react";
import CookingTimer from "../components/CookingTimer";
import { getRecipe } from "../services/recipes.service";
import type { User } from "../models/user";

export interface RecipeDetailPageProps {
    deleteRecipe : (id : number) => Promise<void>,
    user  : User|null,
}

const RecipeDetailPage = ({deleteRecipe,user}:RecipeDetailPageProps) =>{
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
        {user!==null &&(user.id===recipe.authorId || user.role==="admin") &&
        <>
        <Button size="small" component={Link} to={`/recipes/${recipe.id}/edit`}>Modifier la recette</Button>
        <Button size="small" onClick={()=>handleDelete()}>Supprimer la recette</Button>
        </>}
         </> :
        <> 
    <Button component={Link} to="/">Retour aux recettes</Button> 
    </>
    }
    </Stack>

    )
        
    
};
export default RecipeDetailPage;
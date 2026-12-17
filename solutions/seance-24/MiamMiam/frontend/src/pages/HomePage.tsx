import { Alert, Button, Checkbox, CircularProgress, FormControlLabel, Stack, Typography } from "@mui/material";
import type { Recipe } from "../models/recipe"
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import RecipeList from "../components/RecipeList";
import { useSearchParams } from "react-router";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import type { Category } from "../models/category";
import { useEffect, useState } from "react";
import { getRecipes } from "../services/recipes.service";

export interface HomePageProps {
    resetFilter : ()=>void,
    showOnlyFavorites : boolean,
    showFavorite : ()=>void,
    toggleFavorite : (id : number) =>void,
    isFavorite : (id:number)=>boolean,
    categories : Category[],
}

const HomePage = ({resetFilter,showOnlyFavorites,showFavorite,toggleFavorite,isFavorite,categories}:HomePageProps) => {
    const [searchParams,setSearchParams] = useSearchParams();
    const [filtered,setFiltered] = useState<Recipe[]>([]);
    const query = searchParams.get("search") ?? "";
    const debouncedQuery = useDebouncedValue(query,300);
    const category = searchParams.get("category") ?? "";
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState<string|null>(null);


    useEffect(()=>{
        getRecipes({search:debouncedQuery,categoryId:category === "" ? undefined : Number(category)}).then((data)=>setFiltered(data))
        .catch((err:unknown)=>setError(err instanceof Error ? err.message : "Erreur inconnue"))
        .finally(()=>setLoading(false))
    },[debouncedQuery,category])

    const filteredRecipe = filtered.filter((r)=> (!showOnlyFavorites || isFavorite(r.id)));

    const resultat = filteredRecipe.length;

    if(loading) return <CircularProgress/>
    if (error) return <Alert severity="error">Impossible de charger les recettes : {error}</Alert>

    return(
        <Stack>
            <Stack direction="row" spacing={2}>
                <SearchBar value={query} onChange={(texte)=>setSearchParams({search:texte,category})} />
                    {debouncedQuery!==query && <Typography>Recherche ...</Typography>} 
                <CategoryFilter categories={categories} value={category === "" ? null : Number(category)} onChange={(id)=>setSearchParams({ search: query, category: id === null ? "" : String(id) })} />
                <Typography> {resultat !==0 ? `Résultats : ${resultat}`: "Aucune recette trouvée"}</Typography>
                {resultat===0 && <Button onClick={()=>
                    {
                    setSearchParams({});
                    resetFilter();
                }}>Réinitialiser les filtres</Button>}
                <FormControlLabel
                label="Favoris uniquement"
                control={<Checkbox checked={showOnlyFavorites} onChange={()=>showFavorite()} />} />
          </Stack>

        <RecipeList recipes={filteredRecipe} isFavorite={isFavorite} toggleFavorite={toggleFavorite} categories={categories}/>
        </Stack>
    )
};
export default HomePage;
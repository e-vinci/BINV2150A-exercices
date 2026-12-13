import { Button, Checkbox, FormControlLabel, Stack, Typography } from "@mui/material";
import type { Recipe } from "../models/recipe"
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import RecipeList from "../components/RecipeList";
import { useSearchParams } from "react-router";

export interface HomePageProps {
    recipes : Recipe[],
    resetFilter : ()=>void,
    showOnlyFavorites : boolean,
    showFavorite : ()=>void,
    favorites : number[];
    toggleFavorite : (id : number) =>void
}

const HomePage = ({recipes, resetFilter,showOnlyFavorites,showFavorite,favorites,toggleFavorite}:HomePageProps) => {
    const  [searchParams,setSearchParams] = useSearchParams();
    const query = searchParams.get("search") ?? "";
    const category = searchParams.get("category") ?? "";
    const filteredRecipe = recipes.filter((r)=>
    (r.title.toLowerCase().includes(query.toLowerCase())|| r.description.toLowerCase().includes(query.toLowerCase()))&&
    (category==="" || r.categoryId ===(Number(category)))&&
    (!showOnlyFavorites || favorites.includes(r.id)));

    const resultat = filteredRecipe.length;

    return(
        <Stack>
            <Stack direction="row" spacing={2}>
                <SearchBar value={query} onChange={(texte)=>setSearchParams({search:texte,category})} />
                <CategoryFilter value={category === "" ? null : Number(category)} onChange={(id)=>setSearchParams({ search: query, category: id === null ? "" : String(id) })} />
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

        <RecipeList recipes={filteredRecipe} favorites={favorites} toggleFavorite={toggleFavorite}/>
        </Stack>
    )
};
export default HomePage;
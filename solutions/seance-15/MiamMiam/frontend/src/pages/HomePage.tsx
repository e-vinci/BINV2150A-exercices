import { Button, Checkbox, FormControlLabel, Stack, Typography } from "@mui/material";
import type { Recipe } from "../models/recipe"
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import RecipeList from "../components/RecipeList";

export interface HomePageProps {
    valueSearch : string,
    onChangeSearch : (texte : string) => void,
    valueFilter : number | null,
    onChangeFilter : (id : number|null) =>void,
    filteredRecipe : Recipe[],
    resetFilter : ()=>void,
    showOnlyFavorites : boolean,
    showFavorite : ()=>void,
    deleteRecipe : (id:number) =>void 
    favorites : number[];
    toggleFavorite : (id : number) =>void
}

const HomePage = ({valueSearch,onChangeSearch,valueFilter,onChangeFilter,filteredRecipe,resetFilter,showOnlyFavorites,showFavorite,deleteRecipe,favorites,toggleFavorite}:HomePageProps) => {
    const resultat = filteredRecipe.length;
    return(
        <Stack>
            <Stack direction="row" spacing={2}>
                <SearchBar value={valueSearch} onChange={onChangeSearch} />
                <CategoryFilter value={valueFilter} onChange={onChangeFilter} />
                <Typography> {resultat !==0 ? `Résultats : ${resultat}`: "Aucune recette trouvée"}</Typography>
                {resultat===0 && <Button onClick={()=>resetFilter()}>Réinitialiser les filtres</Button>}
                <FormControlLabel
                label="Favoris uniquement"
                control={<Checkbox checked={showOnlyFavorites} onChange={()=>showFavorite()} />} />
          </Stack>

        <RecipeList recipes={filteredRecipe} onDelete={deleteRecipe} favorites={favorites} toggleFavorite={toggleFavorite}/>
        </Stack>
    )
};
export default HomePage;
import PageLayout from "./components/PageLayout";
import RecipeList from "./components/RecipeList";
import RecipeDetail from "./components/RecipeDetail";
import { recipes as initialRecipes } from "./data/recipes";
import { Button, Checkbox, createTheme, CssBaseline, FormControlLabel, Stack, ThemeProvider, Typography } from "@mui/material";
import RecipeForm from "./components/RecipeForm";
import type { NewRecipe, Recipe } from "./models/recipe";
import { useState } from "react";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";

const theme = createTheme({
  palette : {
    primary : { main : "#e65100"}
  }
});


const App = () =>{
  const [recipes,setRecipes] = useState<Recipe[]>(initialRecipes);
  const [search,setSearch] = useState("");
  const [selectedChip,setSelectedChip] = useState<number|null>(null);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [showOnlyFavorites,setShowOnlyFavorites] = useState(false);

  const addRecipe = (newRecipe : NewRecipe ) => {
    const recipe: Recipe = {...newRecipe,id:Date.now(),authorId:1}
    setRecipes([...recipes,recipe]);
  }

  const deleteRecipe = (id : number) => {
    setRecipes(recipes.filter((r)=> r.id!==id));
  }

  const filteredRecipe = recipes.filter((r) =>
  (r.title.toLowerCase().includes(search.toLowerCase()) || r.description.toLowerCase().includes(search.toLowerCase()))
  &&
  (selectedChip === null || r.categoryId === selectedChip) && (!showOnlyFavorites || favorites.includes(r.id))
);

const showFavorite = () => {
  setShowOnlyFavorites((prev)=>!prev);
}

  const resetFilter = ()=> {
    setSearch("");
    setSelectedChip(null);
    setShowOnlyFavorites(false);
  }
  const resultat = filteredRecipe.length;

  const toggleFavorite = (id: number) => {
  if (!favorites.includes(id)) {
    setFavorites([...favorites, id]);
  } else {
    setFavorites(favorites.filter((f) => f !== id));
  }
};

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline/>
      <div className="app">
        <PageLayout title="MiamMiam" favorites={favorites}>
          <RecipeForm onAdd={addRecipe}/>
          <Stack direction="row" spacing={2}>
              <SearchBar value={search} onChange={setSearch} />
              <CategoryFilter value={selectedChip} onChange={setSelectedChip} />
              <Typography> {resultat !==0 ? `Résultats : ${resultat}`: "Aucune recette trouvée"}</Typography>
              {resultat===0 && <Button onClick={()=>resetFilter()}>Réinitialiser les filtres</Button>}
              <FormControlLabel
                label="Favoris uniquement"
                control={<Checkbox checked={showOnlyFavorites} onChange={()=>showFavorite()} />} />
          </Stack>
          <RecipeList recipes={filteredRecipe} onDelete={deleteRecipe} favorites={favorites} toggleFavorite={toggleFavorite}/>
          <RecipeDetail recipe={recipes[0]} />
        </PageLayout>
      </div>
      
    </ThemeProvider>
  );
};

export default App;
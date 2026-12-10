import Layout from "./components/Layout";
import { recipes as initialRecipes } from "./data/recipes";
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import type { NewRecipe, Recipe } from "./models/recipe";
import { useState } from "react";
import HomePage from "./pages/HomePage";
import AddRecipePage from "./pages/AddRecipePage";
import RecipeDetailPage from "./pages/RecipeDetailPage";
import NotFoundPage from "./pages/NotFoundPage";
import { BrowserRouter, Route, Routes } from "react-router";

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
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout title="MiamMiam" favorites={favorites}/>}>
          <Route index element={<HomePage valueSearch={search} valueFilter={selectedChip} filteredRecipe={filteredRecipe} favorites={favorites} showOnlyFavorites={showOnlyFavorites}
          onChangeFilter={setSelectedChip} onChangeSearch={setSearch} showFavorite={showFavorite} resetFilter={resetFilter} toggleFavorite={toggleFavorite}
          deleteRecipe={deleteRecipe}/>}/>
          <Route path="recipes/new" element={<AddRecipePage addRecipe={addRecipe}/>}/>
          <Route path="recipes/:id" element={<RecipeDetailPage recipes={recipes}/>}/>
          <Route path="*" element = {<NotFoundPage/>}/>
        </Route>
      </Routes>
      </BrowserRouter>      
    </ThemeProvider>
  );
};

export default App;
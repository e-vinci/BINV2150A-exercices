import Layout from "./components/Layout";
import { recipes as initialRecipes } from "./data/recipes";
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import type { NewRecipe, Recipe } from "./models/recipe";
import { useEffect, useState } from "react";
import HomePage from "./pages/HomePage";
import AddRecipePage from "./pages/AddRecipePage";
import RecipeDetailPage from "./pages/RecipeDetailPage";
import NotFoundPage from "./pages/NotFoundPage";
import { BrowserRouter, Route, Routes} from "react-router";
import { loadFavorites, saveFavorites } from "./utils/storage";

const theme = createTheme({
  palette : {
    primary : { main : "#e65100"}
  }
});


const App = () =>{
  const [recipes,setRecipes] = useState<Recipe[]>(initialRecipes);
  const [favorites, setFavorites] = useState<number[]>(()=>loadFavorites());
  const [showOnlyFavorites,setShowOnlyFavorites] = useState(false);

  useEffect(()=>{
        saveFavorites(favorites);
    },[favorites])

  const addRecipe = (newRecipe : NewRecipe ) => {
    const recipe: Recipe = {...newRecipe,id:Date.now(),authorId:1}
    setRecipes([...recipes,recipe]);
    return recipe.id;
  }

  const deleteRecipe = (id : number) => {
    setRecipes(recipes.filter((r)=> r.id!==id));
  }

const showFavorite = () => {
  setShowOnlyFavorites((prev)=>!prev);
}

  const resetFilter = ()=> {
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
          <Route index element={<HomePage recipes={recipes} favorites={favorites} showOnlyFavorites={showOnlyFavorites}
           showFavorite={showFavorite} resetFilter={resetFilter} toggleFavorite={toggleFavorite}/>}/>
          <Route path="recipes/new" element={<AddRecipePage addRecipe={addRecipe}/>}/>
          <Route path="recipes/:id" element={<RecipeDetailPage recipes={recipes} deleteRecipe={deleteRecipe}/>}/>
          <Route path="*" element = {<NotFoundPage/>}/>
        </Route>
      </Routes>
      </BrowserRouter>      
    </ThemeProvider>
  );
};

export default App;
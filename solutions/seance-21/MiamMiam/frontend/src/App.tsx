import Layout from "./components/Layout";
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { useState } from "react";
import HomePage from "./pages/HomePage";
import AddRecipePage from "./pages/AddRecipePage";
import RecipeDetailPage from "./pages/RecipeDetailPage";
import NotFoundPage from "./pages/NotFoundPage";
import { BrowserRouter, Route, Routes} from "react-router";
import { useRecipes } from "./hooks/useRecipes";
import { useFavorites } from "./hooks/useFavorites";
import { useCategorie } from "./hooks/useCategories";
const theme = createTheme({
  palette : {
    primary : { main : "#e65100"}
  }
});


const App = () =>{
  const {recipes,addRecipe,deleteRecipe,loading,error} = useRecipes();
  const {categories} =useCategorie();
  const [showOnlyFavorites,setShowOnlyFavorites] = useState(false);
  const {favorites,isFavorite,toggleFavorite} = useFavorites();



const showFavorite = () => {
  setShowOnlyFavorites((prev)=>!prev);
}

  const resetFilter = ()=> {
    setShowOnlyFavorites(false);
  }
  

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline/>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout title="MiamMiam" favorites={favorites}/>}>
          <Route index element={<HomePage recipes={recipes} isFavorite={isFavorite} showOnlyFavorites={showOnlyFavorites}
           showFavorite={showFavorite} resetFilter={resetFilter} toggleFavorite={toggleFavorite} categories={categories} loading={loading} error={error}/>}/>
          <Route path="recipes/new" element={<AddRecipePage addRecipe={addRecipe} categories={categories} />}/>
          <Route path="recipes/:id" element={<RecipeDetailPage deleteRecipe={deleteRecipe}/>}/>
          <Route path="*" element = {<NotFoundPage/>}/>
        </Route>
      </Routes>
      </BrowserRouter>      
    </ThemeProvider>
  );
};

export default App;
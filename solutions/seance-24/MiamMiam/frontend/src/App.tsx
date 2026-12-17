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
import { useAuth } from "./hooks/useAuth";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import RecipeUpdate from "./pages/RecipeUpdate";
import FavoritesPage from "./pages/FavoritesPage";
import MyRecipesPage from "./pages/MyRecipesPage";
const theme = createTheme({
  palette : {
    primary : { main : "#e65100"}
  }
});


const App = () =>{
  const { token, user, login, register, logout } = useAuth();

  const {addRecipe,deleteRecipe,updateRecipe} = useRecipes(token);
  const {categories} =useCategorie();
  const [showOnlyFavorites,setShowOnlyFavorites] = useState(false);
  const {favorites,isFavorite,toggleFavorite} = useFavorites(token);

  const isLoggin = token!==null;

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
        <Route path="/" element={<Layout user={user} isLoggin={isLoggin} logout={logout}title="MiamMiam" favorites={favorites}/>}>
          <Route index element={<HomePage isFavorite={isFavorite} showOnlyFavorites={showOnlyFavorites}
           showFavorite={showFavorite} resetFilter={resetFilter} toggleFavorite={toggleFavorite} categories={categories}/>}/>
          <Route path="recipes/new" element={<AddRecipePage isLoggin={isLoggin} addRecipe={addRecipe} categories={categories} />}/>
          <Route path="recipes/:id" element={<RecipeDetailPage user={user} deleteRecipe={deleteRecipe}/>}/>
          <Route path="*" element = {<NotFoundPage/>}/>
          <Route path="login" element={<LoginPage onLogin={login}/>}/>
          <Route path="register" element={<RegisterPage onRegister={register}/>}/>
          <Route path="recipes/:id/edit" element={<RecipeUpdate updateRecipe={updateRecipe} categories={categories} isLoggin={isLoggin} user={user}/>}/>
          <Route path="favorites" element={<FavoritesPage token={token} isFavorite={isFavorite} toggleFavorite={toggleFavorite} categories={categories}/>}/>
          <Route path="my-recipes" element={<MyRecipesPage isLoggin={isLoggin} user={user} isFavorite={isFavorite} toggleFavorite={toggleFavorite} categories={categories}/>}/>
        </Route>
      </Routes>
      </BrowserRouter>      
    </ThemeProvider>
  );
};

export default App;
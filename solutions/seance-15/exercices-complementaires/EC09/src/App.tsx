import { useState } from "react";
import { movies } from "./data/movies";
import HomePage from "./pages/HomePage";
import Layout from "./Layout";
import MoviesPage from "./pages/MoviesPage";
import MyListPage from "./pages/MyListPage";
import NotFoundPage from "./pages/NotFound";
import { BrowserRouter, Route, Routes } from "react-router";

const App = () => {
  const [list,setList] = useState<number[]>([]);

  const addMovieToList = ( id : number) => {
    
    setList([...list,id])
  }

    const removeMovieFromList = ( id : number) => {

    setList(list.filter((i)=>i!==id));
  }

  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Layout/>}>
      <Route index element={<HomePage list={list} />}/>
      <Route path="movies" element={<MoviesPage movies={movies} list={list} addMovie={addMovieToList} removeMovie={removeMovieFromList}/>}/>
      <Route path="my-list" element={<MyListPage list={list} movies={movies}/>}/>
      <Route path="*" element={ <NotFoundPage/>}/>
      </Route>
    </Routes>
    </BrowserRouter>
    
  )
};
export default App;
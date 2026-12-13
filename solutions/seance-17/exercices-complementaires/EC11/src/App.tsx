import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "./pages/Layout";
import CounterPage from "./pages/CounterPage";
import TasksPage from "./pages/TasksPage";
import NotePage from "./pages/NotePage";
import { loadTheme, saveTheme } from "./utils/storage";

const App = () => {
  const [isDark,setIsDark] = useState(()=>loadTheme());

  const theme = createTheme ({
    palette:{
      mode : isDark ? "dark" : "light"
    }
  });
  useEffect(()=>{
    saveTheme(isDark);
  },[isDark])

  const toggleTheme = () => {
    setIsDark((prev)=>!prev);
  }
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline>
        <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout isDark={isDark} onChange={toggleTheme}/>}>
          <Route index element={<CounterPage/>}/>
          <Route path="tasks" element={<TasksPage/>} />
          <Route path="note" element={<NotePage/>} />
          </Route>
        </Routes>
        </BrowserRouter>
      </CssBaseline>
    </ThemeProvider>
  )
}
export default App;

import { useEffect, useState } from "react";
import {
  Container,
  createTheme,
  CssBaseline,
  FormControlLabel,
  Stack,
  Switch,
  ThemeProvider,
  Typography,
} from "@mui/material";
import ClickCounter from "./components/ClickCounter";
import { loadThemeMode, saveThemeMode } from "./utils/storage";
import type { ThemeMode } from "./utils/storage";
import TodoList from "./components/TodoList";
import QuickNote from "./components/QuickNote";

const App = () => {
  const [mode, setMode] = useState<ThemeMode>(() => loadThemeMode());

  useEffect(() => {
    saveThemeMode(mode);
  }, [mode]);

  const theme = createTheme({ palette: { mode } });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="sm">
        <Stack spacing={4} sx={{ py: 4 }}>
          <Typography variant="h4" component="h1">
            EC11
          </Typography>

          <FormControlLabel
            control={
              <Switch
                checked={mode === "dark"}
                onChange={(e) => setMode(e.target.checked ? "dark" : "light")}
              />
            }
            label="Mode sombre"
          />

          <ClickCounter />
          <TodoList />
          <QuickNote />
        </Stack>
      </Container>
    </ThemeProvider>
  );
};

export default App;
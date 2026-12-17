// SOLUTION EC-Context - étape 1 : fichier ajouté (aucune prop : chaque composant lit les contextes lui-même)
import { Container } from "@mui/material";
import Header from "./components/Header";
import Welcome from "./components/Welcome";

const App = () => (
  <>
    <Header />
    <Container sx={{ mt: 4 }}>
      <Welcome />
    </Container>
  </>
);

export default App;

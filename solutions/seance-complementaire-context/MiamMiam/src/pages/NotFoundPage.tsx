// Page 404 du boilerplate réécrite avec MUI (séance 15)
import { Button, Typography } from "@mui/material";
import { Link } from "react-router";

const NotFoundPage = () => (
  <>
    <Typography variant="h4" component="h1" gutterBottom>
      Page introuvable
    </Typography>
    <Button component={Link} to="/">
      Retour aux recettes
    </Button>
  </>
);

export default NotFoundPage;

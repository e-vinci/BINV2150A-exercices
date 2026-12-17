// SOLUTION S24 - état des séances 07 à 23 (séance 15) : page 404 du boilerplate réécrite avec MUI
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

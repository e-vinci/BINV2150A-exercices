import { Button, Typography } from "@mui/material";
import { Link } from "react-router";

const NotFoundPage = () => {
    return (
        <>
        <Typography>Page introuvable.</Typography>
        <Button component={Link} to='/'>Retour à l'accueil</Button>
        </>
    )
};
export default NotFoundPage;
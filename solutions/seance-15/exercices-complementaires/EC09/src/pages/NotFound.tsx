import { Button, Typography } from "@mui/material"
import { Link } from "react-router"

const NotFoundPage = ()=> {
    return (
        <>
        <Typography variant="h4">Page introuvable</Typography>
        <Button  size="large" fullWidth component={Link} to="/movies">Voir les films</Button>
        </>
    )
};
export default NotFoundPage;
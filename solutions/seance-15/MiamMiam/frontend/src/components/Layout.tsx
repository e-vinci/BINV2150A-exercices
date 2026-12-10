import { AppBar, Button, Container, Toolbar, Typography } from "@mui/material";
import miammiam from "../assets/miammiam.png"
import { Link, Outlet } from "react-router";

export interface LayoutProps {
    title : string,
    favorites : number[]
};

const Layout  = ({title,favorites}: LayoutProps) => {
    return(
        <>
        <AppBar position="static">
            <Toolbar>
                <Typography variant="h6" component="h1" >{title}</Typography>
                <img src={miammiam} alt="Logo MiamMiam" style={{ height: 40, marginRight: 16 }}   />
                <Typography sx={{ flexGrow: 1 }}> Favoris : {favorites.length} </Typography>
                <Button color="inherit" component={Link} to="/">Recettes</Button>
                <Button color="inherit" component={Link} to="/recipes/new">Ajouter une recette</Button>
            </Toolbar>
        </AppBar>
        <main>
            <Container>
               <Outlet/> 
            </Container>
        </main>
        <footer>
            <p>© 2026 MiamMiam.</p>
        </footer>
        </>

    )
};

export default Layout;
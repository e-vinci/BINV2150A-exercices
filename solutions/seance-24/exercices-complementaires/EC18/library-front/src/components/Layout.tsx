import { AppBar, Button, Container, Toolbar, Typography } from "@mui/material";
import { Link, Outlet } from "react-router";
import type { User } from "../models/user";

export interface LayoutProps {
    user : User|null,
    isLoggin : boolean,
    logout : () => void
};

const Layout = ({user,isLoggin,logout}:LayoutProps) => {
    return(
        <>
        <AppBar position="static">
            <Toolbar>
                <Typography variant="h6" component="h1" sx={{flexGrow:1}}>Bibliothèque</Typography>
                <Button color="inherit" component={Link} to="/">Livres</Button>
                {isLoggin && <Button color="inherit" component={Link} to="/books/new">Ajouter un livre</Button>}
                {isLoggin && <Button color="inherit" component={Link} to="/loans">Mes emprunts</Button>}
                {isLoggin ?
                <>
                <Typography sx={{mx:2}}>{user?.firstName}</Typography>
                <Button color="inherit" onClick={()=>logout()}>Déconnexion</Button>
                </>
                :
                <>
                <Button color="inherit" component={Link} to="/login">Connexion</Button>
                <Button color="inherit" component={Link} to="/register">Inscription</Button>
                </>
                }
            </Toolbar>
        </AppBar>
        <main>
            <Container sx={{p:2}}>
                <Outlet/>
            </Container>
        </main>
        </>
    )
};
export default Layout;

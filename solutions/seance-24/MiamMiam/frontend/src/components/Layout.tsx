import { AppBar, Button, Container, Stack, Toolbar, Typography } from "@mui/material";
import miammiam from "../assets/miammiam.png"
import { Link, Outlet } from "react-router";
import type { User } from "../models/user";

export interface LayoutProps {
    title : string,
    favorites : number[],
    isLoggin : boolean,
    logout: ()=>void ,
    user : User|null
};

const Layout  = ({title,favorites,isLoggin,logout,user}: LayoutProps) => {
    return(
        <>
        <AppBar position="static">
            <Toolbar>
                <Typography variant="h6" component="h1" >{title}</Typography>
                <img src={miammiam} alt="Logo MiamMiam" style={{ height: 40, marginRight: 16 }}   />
                <Typography sx={{ flexGrow: 1 }}> Favoris : {favorites.length} </Typography>
                <Button color="inherit" component={Link} to="/">Recettes</Button>
                {isLoggin&&<Button color="inherit" component={Link} to="/recipes/new">Ajouter une recette</Button>}
                {isLoggin&&<Button color="inherit" component={Link} to="/favorites">Mes favoris</Button>}
                {isLoggin&&<Button color="inherit" component={Link} to="/my-recipes">Mes recettes</Button>}
                {isLoggin ?
                <>
                <Button color="inherit" onClick={()=>logout()}>Déconnexion</Button>
                {isLoggin && <Typography>{user?.firstName}</Typography>}
                </>
:
                <Stack spacing={2} direction="row">
                    <Button color="inherit" component={Link} to="/login" >Connexion</Button>
                    <Button color="inherit" component={Link} to="/register">Inscription</Button>
                </Stack>
                }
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
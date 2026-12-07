import { AppBar, Container, Toolbar, Typography } from "@mui/material";
import { type ReactNode } from "react";
import miammiam from "../assets/miammiam.png"

export interface PageLayoutProps {
    title : string,
    children : ReactNode,
    favorites : number[]
};

const PageLayout  = ({title,children,favorites}: PageLayoutProps) => {
    return(
        <>
        <AppBar position="static">
            <Toolbar>
                <Typography variant="h6" component="h1">{title}</Typography>
                <img src={miammiam} alt="Logo MiamMiam" style={{ height: 40, marginRight: 16 }} />
                <Typography> Favoris : {favorites.length}</Typography>
            </Toolbar>
        </AppBar>
        <main>
            <Container>
               {children} 
            </Container>
        </main>
        <footer>
            <p>© 2026 MiamMiam.</p>
        </footer>
        </>

    )
};

export default PageLayout;
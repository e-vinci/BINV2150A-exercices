import { AppBar, Button, Container, Toolbar} from "@mui/material"
import { Link, Outlet } from "react-router"

const Layout = () => {
    return(
        <>
        <AppBar position="static">
            <Toolbar>
                <Button sx={{flexGrow:0.5}} color="inherit" component={Link} to="/">Salle</Button>
                <Button  sx={{flexGrow:0.5}}color="inherit" component={Link} to="/reservations">Réservation</Button>
            </Toolbar>
        </AppBar>
       <main>
            <Container sx={{p:1}}>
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
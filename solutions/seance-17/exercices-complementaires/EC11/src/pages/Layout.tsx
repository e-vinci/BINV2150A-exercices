import { AppBar, Button, Container, FormControlLabel, Switch, Toolbar } from "@mui/material";
import { Link, Outlet } from "react-router";

export interface LayoutProps {
    isDark : boolean,
    onChange : ()=>void
}
const Layout = ({isDark,onChange}:LayoutProps) => {
    return(
    <>
    <AppBar position="static">
        <Toolbar>
            <Button color="inherit" component={Link} to="/">Titre de l'onglet</Button>
            <Button color="inherit" component={Link} to="/tasks">Liste des tâches</Button>
            <Button color="inherit" component={Link} to="/note">Note rapide</Button>
            <FormControlLabel control={<Switch checked={isDark} onChange={onChange}/>}
            label={isDark ?"Mode sombre":"Mode clair"} />
        </Toolbar>
    </AppBar>
    <Container sx={{ py: 4 }}>
        <Outlet/>
    </Container>
    </>
    )
};
export default Layout;
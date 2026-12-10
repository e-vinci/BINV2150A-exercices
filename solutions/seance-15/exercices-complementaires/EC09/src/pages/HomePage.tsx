import { Container, Typography } from "@mui/material";

export interface HomePageProps {
    list : number[]
}

const HomePage = ({list}:HomePageProps)=> {
    const nombre = list.length;
    return(
        <Container>
            <Typography> Bienvenue dans notre site de films authentique !</Typography>
            <Typography> Nombre de films dans "Ma liste" : {nombre}</Typography>
        </Container>

    )
};
export default HomePage;
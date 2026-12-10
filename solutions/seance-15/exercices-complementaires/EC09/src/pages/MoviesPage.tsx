import { Button, Grid, Paper, Typography } from "@mui/material";
import type { Movie } from "../models/movie";

export interface MoviesPageProps {
    movies : Movie[],
    list : number[],
    addMovie : (id : number) => void,
    removeMovie : (id : number) =>void

}

const MoviesPage = ({movies,list,addMovie,removeMovie}:MoviesPageProps) => {
    return(
        <Grid container spacing={2}>
            {movies.map((m)=>(

            <Grid key={m.id} size={{xs:12,sm:6,md:4}}>   
            <Paper sx={{ p:2 }}>
            <Typography>Titre : {m.title}</Typography>
            <Typography>Année : {m.year}</Typography>
            <Typography> Genre : {m.genre}</Typography>
            {list.includes(m.id) ? <Button onClick={()=>removeMovie(m.id)}>Retirer de ma liste</Button> :
            <Button onClick={()=>addMovie(m.id)}>Ajouter à ma liste</Button>}
            </Paper>
            </Grid>
            ))}
        </Grid>
    )
};
export default MoviesPage;
import { Button,Paper, Stack, Typography } from "@mui/material";
import { Link } from "react-router";
import type { Movie } from "../models/movie";

export interface MyListPageProps {
    list : number[],
    movies : Movie[]
} 
const MyListPage = ({list,movies}:MyListPageProps) =>{
    const mov = movies.filter(m=>list.includes(m.id));
    return (
        <Stack spacing={2}>
            {mov.length===0 ? (
            <>
            <Typography>
                Ma liste est vide
            </Typography>
            <Button component={Link} to="/movies">Voir les films</Button>
            </>
        ) :(
            mov.map((m)=>(
        <Paper key={m.id} sx={{p:2}}> 
            <Typography>Titre : {m.title}</Typography>
            <Typography>Année : {m.year}</Typography>
            <Typography> Genre : {m.genre}</Typography>
        </Paper>
        
        )
        ))}
        </Stack>
    )
};
export default MyListPage;
import { Alert, Button, CircularProgress, Stack, Typography } from "@mui/material";
import { Link } from "react-router";
import type { Book } from "../models/book";

export interface HomePageProps {
    books : Book[],
    loading : boolean,
    error : string|null
};

const HomePage = ({books,loading,error}:HomePageProps) => {
    if (loading) return <CircularProgress/>
    if (error) return <Alert severity="error">Impossible de charger les livres : {error}</Alert>

    return(
        <Stack spacing={2}>
            <Typography variant="h5" component="h2">Livres</Typography>
            {books.map((b)=>(
                <Stack key={b.id} direction="row" spacing={2} sx={{border:1, borderColor:"grey.400", p:2}}>
                    <Typography sx={{flexGrow:1}}>{b.title} - {b.author}</Typography>
                    <Typography color={b.borrowerId===null ? "success" : "error"}>{b.borrowerId===null ? "disponible" : "emprunté"}</Typography>
                    <Button variant="outlined" size="small" component={Link} to={`/books/${b.id}`}>Détails</Button>
                </Stack>
            ))}
        </Stack>
    )
};
export default HomePage;

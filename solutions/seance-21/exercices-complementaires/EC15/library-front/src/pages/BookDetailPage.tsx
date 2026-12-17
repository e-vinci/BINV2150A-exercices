import { Alert, Button, CircularProgress, Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import type { Book } from "../models/book";
import { getBook } from "../services/books.service";

export interface BookDetailPageProps {
    removeBook : (id : number) => Promise<void>
};

const BookDetailPage = ({removeBook}:BookDetailPageProps) => {
    const {id} = useParams();
    const navigate = useNavigate();
    const [book,setBook] = useState<Book|null>(null);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState<string|null>(null);

    useEffect(()=>{
        getBook(Number(id)).then((data)=>setBook(data))
        .catch((err:unknown)=>setError(err instanceof Error ? err.message : "Erreur inconnue"))
        .finally(()=>setLoading(false))
    },[id])

    const handleDelete = async () => {
        try {
            await removeBook(Number(id));
            navigate("/",{replace:true});
        } catch (err) {
            setError(err instanceof Error ? err.message : "La suppression a échoué");
        }
    }

    if (loading) return <CircularProgress/>
    if (!book) return (
        <Stack spacing={2}>
            <Alert severity="error">Livre introuvable</Alert>
            <Button component={Link} to="/">Retour à la liste</Button>
        </Stack>
    )

    return(
        <Stack spacing={1}>
            <Typography variant="h5" component="h2">{book.title}</Typography>
            <Typography>Auteur : {book.author}</Typography>
            <Typography>Année : {book.year}</Typography>
            <Typography>{book.available ? "Disponible" : "Emprunté"}</Typography>
            {error && <Alert severity="error">{error}</Alert>}
            <Stack direction="row" spacing={2}>
                <Button variant="outlined" onClick={()=>navigate(-1)}>Retour</Button>
                <Button variant="contained" color="error" onClick={()=>handleDelete()}>Supprimer</Button>
            </Stack>
        </Stack>
    )
};
export default BookDetailPage;

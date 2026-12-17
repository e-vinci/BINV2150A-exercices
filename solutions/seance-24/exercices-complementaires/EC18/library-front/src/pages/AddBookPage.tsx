import { Alert, Button, Stack, TextField, Typography } from "@mui/material";
import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { Navigate, useNavigate } from "react-router";
import type { Book, NewBook } from "../models/book";

export interface AddBookPageProps {
    addBook : (newBook : NewBook) => Promise<Book>,
    isLoggin : boolean
};

const AddBookPage = ({addBook,isLoggin}:AddBookPageProps) => {
    const navigate = useNavigate();
    const [form,setForm] = useState({title:"",author:"",year:""});
    const [submitted,setSubmitted] = useState(false);
    const [error,setError] = useState<string|null>(null);

    const titleError = form.title.trim().length===0;
    const authorError = form.author.trim().length===0;
    const yearError = form.year==="" || Number(form.year)<=0;

    const handleChange = (e : ChangeEvent<HTMLInputElement|HTMLTextAreaElement>) => {
        const {name,value} = e.target;
        setForm({...form,[name]:value});
    }

    const handleSubmit = async (e : SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitted(true);
        if (titleError || authorError || yearError) return;
        try {
            const book = await addBook({title:form.title, author:form.author, year:Number(form.year)});
            navigate(`/books/${book.id}`);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Erreur inconnue");
        }
    }

    if (!isLoggin) return <Navigate to="/login" replace/>

    return(
        <Stack component="form" spacing={2} onSubmit={handleSubmit}>
            <Typography variant="h5" component="h2">Ajouter un livre</Typography>
            <TextField label="Titre" name="title" value={form.title} onChange={handleChange}
            error={submitted && titleError} helperText={submitted && titleError ? "Le titre est obligatoire" : ""}/>
            <TextField label="Auteur" name="author" value={form.author} onChange={handleChange}
            error={submitted && authorError} helperText={submitted && authorError ? "L'auteur est obligatoire" : ""}/>
            <TextField label="Année" name="year" type="number" value={form.year} onChange={handleChange}
            error={submitted && yearError} helperText={submitted && yearError ? "L'année doit être positive" : ""}/>
            {error && <Alert severity="error">{error}</Alert>}
            <Button type="submit" variant="contained">Ajouter</Button>
            <Button variant="outlined" onClick={()=>navigate(-1)}>Annuler</Button>
        </Stack>
    )
};
export default AddBookPage;

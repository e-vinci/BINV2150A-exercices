import { Alert, Button, CircularProgress, Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router";
import type { Book } from "../models/book";
import { getLoans } from "../services/users.service";

export interface LoansPageProps {
    token : string|null,
    returnBook : (id : number) => Promise<void>
};

const LoansPage = ({token,returnBook}:LoansPageProps) => {
    const [loans,setLoans] = useState<Book[]>([]);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState<string|null>(null);

    useEffect(()=>{
        if (!token) return;
        getLoans(token).then((data)=>setLoans(data))
        .catch((err:unknown)=>setError(err instanceof Error ? err.message : "Erreur inconnue"))
        .finally(()=>setLoading(false))
    },[token])

    const handleReturn = async (id : number) => {
        try {
            await returnBook(id);
            setLoans((prev)=>prev.filter((b)=>b.id!==id));
        } catch (err) {
            setError(err instanceof Error ? err.message : "Le retour a échoué");
        }
    }

    if (!token) return <Navigate to="/login" replace/>
    if (loading) return <CircularProgress/>

    return(
        <Stack spacing={2}>
            <Typography variant="h5" component="h2">Mes emprunts</Typography>
            {error && <Alert severity="error">{error}</Alert>}
            {loans.length===0 && <Typography>Aucun livre emprunté.</Typography>}
            {loans.map((b)=>(
                <Stack key={b.id} direction="row" spacing={2} sx={{border:1, borderColor:"grey.400", p:2}}>
                    <Typography sx={{flexGrow:1}}>{b.title} - {b.author}</Typography>
                    <Button variant="outlined" size="small" component={Link} to={`/books/${b.id}`}>Détails</Button>
                    <Button variant="contained" size="small" onClick={()=>handleReturn(b.id)}>Rendre</Button>
                </Stack>
            ))}
        </Stack>
    )
};
export default LoansPage;

import { Button, Stack, TextField, Typography } from "@mui/material";
import type { Contact } from "../models/contact";
import { Link, useSearchParams } from "react-router";

export interface HomePageProps {
    contacts : Contact[]
}
const HomePage = ({contacts}:HomePageProps) => {
    const [searchParams,setSearchParams] = useSearchParams();
    const query = searchParams.get("q") ??"";
    const filteredContacts = contacts.filter((c) =>c.firstName.toLowerCase().includes(query.toLowerCase()) || c.lastName.toLowerCase().includes(query.toLowerCase())
);
    return (
        <Stack>
            <Typography>Liste des contacts</Typography>
            <TextField label="Rechercher" value={query} onChange={(e) => setSearchParams({q:e.target.value})}></TextField>
            {filteredContacts.map((m)=>(
                <Button key={m.id} component={Link} to={`/contacts/${m.id}`}>{m.lastName} {m.firstName}</Button>
                
            ))}
            <Button component={Link} to="/contacts/new" variant="contained">Ajouter un contact</Button>

        </Stack>
    )
}
export default HomePage;
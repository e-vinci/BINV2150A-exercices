import { useState, type SubmitEvent } from "react";
import { useNavigate } from "react-router";
import { Button, Stack, TextField } from "@mui/material";
import type { NewContact } from "../models/contact";

interface AddContactPageProps {
  onAdd: (contact: NewContact) => number;  
}

const AddContactPage = ({ onAdd }: AddContactPageProps) => {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (firstName.trim() === "" || lastName.trim() === "" || email.trim() === "") {
      return;
    }
    const id = onAdd({ firstName, lastName, email });
    navigate(`/contacts/${id}`);
  };

  return (
    <Stack component="form" onSubmit={handleSubmit} spacing={2}>
      <TextField label="Prénom" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
      <TextField label="Nom" value={lastName} onChange={(e) => setLastName(e.target.value)} />
      <TextField label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <Button type="submit" variant="contained">Ajouter</Button>
      <Button onClick={() => navigate(-1)}>Annuler</Button>
    </Stack>
  );
};

export default AddContactPage;
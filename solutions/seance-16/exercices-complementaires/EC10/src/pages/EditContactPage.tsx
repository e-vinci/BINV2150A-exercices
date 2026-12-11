import { useState, type SubmitEvent } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { Button, Stack, TextField, Typography } from "@mui/material";
import type { Contact } from "../models/contact";

interface EditContactPageProps {
  contacts: Contact[];
  onUpdate: (contact: Contact) => void;
}

const EditContactPage = ({ contacts, onUpdate }: EditContactPageProps) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const contact = contacts.find((c) => c.id === Number(id));

  const [firstName, setFirstName] = useState(contact?.firstName ?? "");
  const [lastName, setLastName] = useState(contact?.lastName ?? "");
  const [email, setEmail] = useState(contact?.email ?? "");

  if (!contact) {
    return (
      <>
        <Typography>Contact introuvable</Typography>
        <Button component={Link} to="/">Retour à la liste</Button>
      </>
    );
  }

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (firstName.trim() === "" || lastName.trim() === "" || email.trim() === "") {
      return;
    }
onUpdate({ id: contact.id, firstName, lastName, email });    navigate(`/contacts/${contact.id}`)
  };

  return (
    <Stack component="form" onSubmit={handleSubmit} spacing={2}>
      <TextField label="Prénom" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
      <TextField label="Nom" value={lastName} onChange={(e) => setLastName(e.target.value)} />
      <TextField label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <Button type="submit" variant="contained">Enregistrer</Button>
      <Button onClick={() => navigate(-1)}>Annuler</Button>
    </Stack>
  );
};

export default EditContactPage;
import { Button, Stack, Typography } from "@mui/material";
import { Link, useNavigate, useParams } from "react-router";
import type { Contact } from "../models/contact";

interface InfoContactProps {
  contacts: Contact[];
  onDelete: (id: number) => void;
}
const InfoContact = ({ contacts, onDelete }: InfoContactProps) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const contact = contacts.find((c) => c.id === Number(id));

  if (!contact) {
    return (
      <>
        <Typography>Contact introuvable</Typography>
        <Button component={Link} to="/">Retour à la liste</Button>
      </>
    );
  }

  const handleDelete = () => {
    onDelete(contact.id);
    navigate("/", { replace: true });
  };

  return (
    <Stack spacing={2}>
      <Typography variant="h5">{contact.firstName} {contact.lastName}</Typography>
      <Typography>Email : {contact.email}</Typography>
      <Button color="success" variant="contained" component={Link} to={`/contacts/${contact.id}/edit`}>Modifier</Button>
      <Button color="error" variant="contained" onClick={handleDelete}>Supprimer</Button>
    </Stack>
  );
};
export default InfoContact;
import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import { Link, useNavigate } from "react-router";
import { Alert, Button, Stack, TextField, Typography } from "@mui/material";
import type { RegisterData } from "../services/auth.service";

interface RegisterPageProps {
  onRegister: (data: RegisterData) => Promise<void>;
}

const RegisterPage = ({ onRegister }: RegisterPageProps) => {
  const navigate = useNavigate();
  const [form, setForm] = useState<RegisterData>({
    email: "",
    password: "",
    firstName: "",
    lastName: "",
  });
  const [error, setError] = useState<string | null>(null);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    try {
      await onRegister(form);
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inconnue");
    }
  };

  return (
    <Stack component="form" spacing={2} onSubmit={handleSubmit}>
      <Typography variant="h5">Inscription</Typography>
      <TextField label="Prénom" name="firstName" value={form.firstName} onChange={handleChange} />
      <TextField label="Nom" name="lastName" value={form.lastName} onChange={handleChange} />
      <TextField label="Email" name="email" type="email" value={form.email} onChange={handleChange} />
      <TextField label="Mot de passe" name="password" type="password" value={form.password} onChange={handleChange} />
      {error && <Alert severity="error">{error}</Alert>}
      <Button type="submit" variant="contained">S'inscrire</Button>
      <Button component={Link} to="/login">Déjà un compte ? Se connecter</Button>
    </Stack>
  );
};

export default RegisterPage;
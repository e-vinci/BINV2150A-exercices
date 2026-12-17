// SOLUTION S24 - état des séances 07 à 23 (séance 23) : formulaire du boilerplate réécrit avec MUI (TextField, Alert)
import { Alert, Button, Stack, TextField, Typography } from "@mui/material";
import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { useNavigate } from "react-router";
import type { RegisterData } from "../models/user";

interface RegisterPageProps {
  onRegister: (data: RegisterData) => Promise<void>;
}

const RegisterPage = ({ onRegister }: RegisterPageProps) => {
  const navigate = useNavigate();
  const [form, setForm] = useState<RegisterData>({ email: "", password: "", firstName: "", lastName: "" });
  const [error, setError] = useState<string | null>(null);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      await onRegister(form);
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inconnue");
    }
  };

  return (
    <>
      {/* SOLUTION S24 - état des séances 07 à 23 (séance 23) : composants MUI à la place des balises HTML */}
      <Typography variant="h4" component="h1" gutterBottom>
        Inscription
      </Typography>
      <Stack component="form" spacing={2} onSubmit={handleSubmit} sx={{ maxWidth: 400 }}>
        <TextField label="Prénom" name="firstName" value={form.firstName} onChange={handleChange} required />
        <TextField label="Nom" name="lastName" value={form.lastName} onChange={handleChange} required />
        <TextField label="Email" type="email" name="email" value={form.email} onChange={handleChange} required />
        <TextField
          label="Mot de passe"
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          required
        />
        {error && <Alert severity="error">{error}</Alert>}
        <Button type="submit" variant="contained">
          S'inscrire
        </Button>
      </Stack>
    </>
  );
};

export default RegisterPage;

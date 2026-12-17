// SOLUTION S24 - état des séances 07 à 23 (séance 23) : formulaire du boilerplate réécrit avec MUI (TextField, Alert)
import { Alert, Button, Stack, TextField, Typography } from "@mui/material";
import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { useNavigate } from "react-router";

interface LoginPageProps {
  onLogin: (email: string, password: string) => Promise<void>;
}

const LoginPage = ({ onLogin }: LoginPageProps) => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState<string | null>(null);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      await onLogin(form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inconnue");
    }
  };

  return (
    <>
      {/* SOLUTION S24 - état des séances 07 à 23 (séance 23) : composants MUI à la place des balises HTML */}
      <Typography variant="h4" component="h1" gutterBottom>
        Connexion
      </Typography>
      <Stack component="form" spacing={2} onSubmit={handleSubmit} sx={{ maxWidth: 400 }}>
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
          Se connecter
        </Button>
      </Stack>
    </>
  );
};

export default LoginPage;

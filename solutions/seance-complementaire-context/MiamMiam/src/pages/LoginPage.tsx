// Formulaire du boilerplate réécrit avec MUI, TextField et Alert (séance 23)
import { Alert, Button, Stack, TextField, Typography } from "@mui/material";
import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { useNavigate } from "react-router";
import { useAuthContext } from "../hooks/useAuthContext"; // SOLUTION Context - étape 3

// SOLUTION Context - étape 3 : plus de prop onLogin (ni d'interface de props), la page lit login dans le contexte
const LoginPage = () => {
  const { login } = useAuthContext();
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
      await login(form.email, form.password); // SOLUTION Context - étape 3 : login du contexte
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inconnue");
    }
  };

  return (
    <>
      {/* Composants MUI à la place des balises HTML (séance 23) */}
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

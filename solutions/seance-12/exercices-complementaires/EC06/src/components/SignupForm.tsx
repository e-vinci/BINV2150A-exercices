import { Button, Stack, TextField, Typography } from "@mui/material";
import { useState, type SubmitEvent } from "react";

interface SignupFormData {
  email: string;
  mdp: string;
  confirmMDP: string;
}

const initialForm: SignupFormData = {
  email: "",
  mdp: "",
  confirmMDP: "",
};

const SignupForm = () => {
  const [form, setForm] = useState<SignupFormData>(initialForm);
  const [emailTouched, setEmailTouched] = useState(false);
  const [mdpTouched, setMdpTouched] = useState(false);
  const [confirmTouched, setConfirmTouched] = useState(false);

  const emailError = !form.email.includes("@");
  const mdpError = form.mdp.length < 8 || !/[0-9]/.test(form.mdp);
  const confirmError = form.confirmMDP === "" || form.confirmMDP !== form.mdp;
  const valid = !emailError && !mdpError && !confirmError;

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!valid) return;
    console.log("Inscription :", { email: form.email, password: form.mdp });
    setForm(initialForm);
    setEmailTouched(false);
    setMdpTouched(false);
    setConfirmTouched(false);
  };

  return (
    <Stack component="form" spacing={2} onSubmit={handleSubmit} sx={{ maxWidth: 400 }}>
      <Typography variant="h5">Inscription</Typography>

      <TextField
        label="Email"
        value={form.email}
        onChange={(e) => {
          setForm({ ...form, email: e.target.value });
          setEmailTouched(true);
        }}
        error={emailTouched && emailError}
        helperText={emailTouched && emailError ? "L'email doit contenir un @" : ""}
      />

      <TextField
        label="Mot de passe"
        type="password"
        value={form.mdp}
        onChange={(e) => {
          setForm({ ...form, mdp: e.target.value });
          setMdpTouched(true);
        }}
        error={mdpTouched && mdpError}
        helperText={mdpTouched && mdpError ? "Au moins 8 caractères, dont un chiffre" : ""}
      />

      <TextField
        label="Confirmation du mot de passe"
        type="password"
        value={form.confirmMDP}
        onChange={(e) => {
          setForm({ ...form, confirmMDP: e.target.value });
          setConfirmTouched(true);
        }}
        error={confirmTouched && confirmError}
        helperText={confirmTouched && confirmError ? "Les mots de passe ne correspondent pas" : ""}
      />

      <Button type="submit" variant="contained" disabled={!valid}>
        S'inscrire
      </Button>
    </Stack>
  );
};

export default SignupForm;
import { Button, MenuItem, Stack, TextField, Typography } from "@mui/material";
import { useState, type SubmitEvent } from "react";

interface StepFormData {
  name: string;
  email: string;
  theme: string;
  language: string;
}

const initialForm: StepFormData = {
  name: "",
  email: "",
  theme: "",
  language: "",
};

const StepForm = () => {
  const [form, setForm] = useState<StepFormData>(initialForm);
  const [step, setStep] = useState(1);

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log("Confirmation :", form);
    setForm(initialForm);
    setStep(1);
  };

  return (
    <Stack component="form" spacing={2} onSubmit={handleSubmit}>
      <Typography variant="h5">Étape {step} / 3</Typography>

      {step === 1 && (
        <>
          <Typography variant="h6">Informations générales</Typography>
          <TextField
            label="Nom"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <TextField
            label="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </>
      )}

      {step === 2 && (
        <>
          <Typography variant="h6">Préférences</Typography>
          <TextField
            select
            label="Thème"
            value={form.theme}
            onChange={(e) => setForm({ ...form, theme: e.target.value })}
          >
            <MenuItem value="Clair">Clair</MenuItem>
            <MenuItem value="Sombre">Sombre</MenuItem>
          </TextField>
          <TextField
            select
            label="Langue"
            value={form.language}
            onChange={(e) => setForm({ ...form, language: e.target.value })}
          >
            <MenuItem value="Français">Français</MenuItem>
            <MenuItem value="English">English</MenuItem>
          </TextField>
        </>
      )}

      {step === 3 && (
        <>
          <Typography variant="h6">Récapitulatif</Typography>
          <Typography>Nom : {form.name}</Typography>
          <Typography>Email : {form.email}</Typography>
          <Typography>Thème : {form.theme}</Typography>
          <Typography>Langue : {form.language}</Typography>
        </>
      )}

      <Stack direction="row" spacing={1}>
        <Button onClick={() => setStep((prev) => prev - 1)} disabled={step === 1}>
          Précédent
        </Button>
        {step < 3 && (
          <Button variant="contained" onClick={() => setStep((prev) => prev + 1)}>
            Suivant
          </Button>
        )} 
        {step===3 && (
          <Button type="submit" variant="contained">
            Confirmer
          </Button>
        )}
      </Stack>
    </Stack>
  );
};

export default StepForm;
import { useEffect, useState } from "react";
import { Stack, TextField, Typography } from "@mui/material";
import { loadNote, saveNote } from "../utils/storage";

const QuickNote = () => {
  const [note, setNote] = useState(() => loadNote());

  useEffect(() => {
    saveNote(note);
  }, [note]);

  return (
    <Stack spacing={2}>
      <Typography variant="h5" component="h2">
        Note rapide
      </Typography>
      <TextField
        label="Votre note"
        multiline
        rows={4}
        fullWidth
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
    </Stack>
  );
};

export default QuickNote;
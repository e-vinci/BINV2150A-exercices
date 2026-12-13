import { Stack, TextField, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { loadNote, saveNote } from "../utils/storage";

const NotePage = () => {
    const [note, setNote] = useState(() => loadNote());

    useEffect(() => {
        saveNote(note);
    }, [note]);

    return (
        <Stack spacing={2}>
            <Typography variant="h4">Note rapide</Typography>
            <TextField
                label="Note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                multiline
                rows={6}
            />
        </Stack>
    );
};
export default NotePage;

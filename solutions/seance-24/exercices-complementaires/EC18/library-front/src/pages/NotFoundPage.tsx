import { Button, Stack, Typography } from "@mui/material";
import { Link } from "react-router";

const NotFoundPage = () => {
    return(
        <Stack spacing={2}>
            <Typography>Page introuvable</Typography>
            <Button component={Link} to="/">Retour à la liste</Button>
        </Stack>
    )
};
export default NotFoundPage;

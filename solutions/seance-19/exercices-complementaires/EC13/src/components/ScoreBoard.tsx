import { Button, Stack, Typography } from "@mui/material";

export interface ScoreBoardProps {
    score : number,
    restart : ()=>void,
    total : number
}
const ScoreBoard = ({score,restart,total}:ScoreBoardProps) => {
    return(
        <Stack>
            <Typography>Votre score : {score}/{total} !</Typography>
            <Button variant="contained" onClick={()=>restart()}>Recommencer</Button>
        </Stack>
    )
}
export default ScoreBoard;
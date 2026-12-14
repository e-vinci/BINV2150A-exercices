import { Button, Paper, Stack, Typography } from "@mui/material";
import type { Question } from "../models/questions";

export interface QuestionCarsProps {
    currentQuestion : Question,
    questionNumber :number
    selectedChoice : number|null,
    answer : (choice : number) => void,
    next : ()=>void,
    isCorrect : boolean,
    total : number
}
const QuestionCard = ({currentQuestion,questionNumber,selectedChoice,answer,next,isCorrect,total}:QuestionCarsProps) => {
    return(
        <Paper>
            <Stack>
                <Typography>Question {questionNumber}/{total} </Typography>
                <Typography>{currentQuestion.text}</Typography>
                {currentQuestion.choices.map((q,index)=>(
                    <Button variant="outlined" key={index} disabled={selectedChoice!=null} onClick={()=>answer(index)}>{q}</Button>
                ))}
                {selectedChoice !== null && (
                <Typography>{isCorrect ? "Bonne réponse !😊" : "Mauvaise réponse !🤡"}</Typography>)}
                {selectedChoice !== null && questionNumber<total && <Button variant="contained" onClick={()=>next()}>Suivant</Button>}

            </Stack>
        </Paper>
    )

}
export default QuestionCard;
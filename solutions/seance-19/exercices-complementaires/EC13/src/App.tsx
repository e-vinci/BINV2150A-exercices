import { Paper, Stack, Typography } from "@mui/material";
import { useQuiz } from "./hooks/useQuiz";
import QuestionCard from "./components/QuestionCard";
import ScoreBoard from "./components/ScoreBoard";
import { useBestScore } from "./hooks/useBestScore";
import { useEffect } from "react";

const App = () => {
  const quizz = useQuiz();
  const {submitScore,bestScore} = useBestScore();

  useEffect(() => {
    if (quizz.isFinished) {
      submitScore(quizz.score);
    }
  }, [quizz.isFinished, quizz.score, submitScore]);

  return (
    <Stack>
      <Paper>
        {!quizz.isFinished ?
        <QuestionCard currentQuestion={quizz.currentQuestion}
            questionNumber={quizz.questionNumber} selectedChoice={quizz.selectedChoice} answer={quizz.answer}
            next={quizz.next} isCorrect={quizz.isCorrect} total={quizz.total} />
        :<><ScoreBoard score={quizz.score} total={quizz.total} restart={quizz.restart}/>
        <Typography>Votre meilleur score : {bestScore}/{quizz.total}</Typography>
        </>}
      </Paper>
    </Stack>
  )
}
export default App;
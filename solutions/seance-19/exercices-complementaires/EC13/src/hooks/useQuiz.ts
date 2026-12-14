import { useState } from "react"
import { questions } from "../data/questions"

export const useQuiz = () =>{
    const [currentIndex, setCurrentIndex] = useState(0); 
    const [score, setScore] = useState(0);                                     
    const [selectedChoice, setSelectedChoice] = useState<number | null>(null); 

    const currentQuestion = questions[currentIndex];
    const questionNumber = currentIndex+1;
    const total = questions.length;
    const isCorrect = currentQuestion.answerIndex===selectedChoice;
    const isFinished = currentIndex === questions.length - 1 && selectedChoice !== null;
    const next = ()=>{
        if(isFinished)
            return;
        setCurrentIndex((prev)=>prev+1);
        setSelectedChoice(null);

    }
    const restart = () =>{
        setScore(0);
        setSelectedChoice(null);
        setCurrentIndex(0);
    };
    const answer = (choiceIndex :number) => {
        if(selectedChoice!=null)
            return;
        setSelectedChoice(choiceIndex);
        if (choiceIndex === currentQuestion.answerIndex) {
            setScore((prev) => prev + 1);
        }
    }
    return {currentQuestion,questionNumber,score,selectedChoice,answer,next,restart,isFinished,total,isCorrect };
}
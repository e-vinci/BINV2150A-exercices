import { useEffect, useState } from "react"
import { loadBestScore, saveBestScore } from "../utils/storage"

export const useBestScore = ()=> {
    const [bestScore,setBestScore] = useState(()=>loadBestScore());

    useEffect(()=>{
        saveBestScore(bestScore);
    },[bestScore])

    const submitScore = (score : number) =>{
        if(score>bestScore) {
            setBestScore(score);
        }
    }
    return {bestScore,submitScore}
}
export const loadBestScore = () => {
    const stored = localStorage.getItem("ec13.score");
    try {
        const parsed = stored ?JSON.parse(stored) : 0;
        return typeof parsed ==="number" ? parsed : 0
    } catch {
        return 0;
    }
};

export const saveBestScore = (score:number)=>{
    localStorage.setItem("ec13.score",JSON.stringify(score));
}
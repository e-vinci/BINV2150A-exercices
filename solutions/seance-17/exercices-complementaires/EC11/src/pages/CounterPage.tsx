import { Button } from "@mui/material";
import { useEffect, useState } from "react";

const CounterPage = () => {
    const [count,setCount] = useState(0);

    useEffect(()=>{
        document.title = `${count} clics`
        return () => {
            document.title = "ec11";
        }
    },[count])

    const handleClick = ()=> {
        setCount((prev)=> prev+1)
    }
    
    return(
        <Button onClick={()=>handleClick()}>Cliquez-moi HAHAHA!!!</Button>
    )
};
export default CounterPage;
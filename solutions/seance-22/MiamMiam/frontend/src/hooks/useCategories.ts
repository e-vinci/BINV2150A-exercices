import { useEffect, useState } from "react"
import type { Category } from "../models/category"
import { getCategories } from "../services/categories.service";

export const useCategorie = () => {
    const [categories,setCategories] = useState<Category[]>([]);
    


    useEffect(()=>{
        getCategories().then((data)=>setCategories(data))
    },[])
    return {categories}
}
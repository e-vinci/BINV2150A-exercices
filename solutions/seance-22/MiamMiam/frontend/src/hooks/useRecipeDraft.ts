import { useEffect, useState, type ChangeEvent } from "react";
import { clearDraft, loadDraft, saveDraft } from "../utils/storage";
import type { IngredientField, IngredientInput, RecipeFormData, StepInput } from "../models/recipeForm";

const initialForm : RecipeFormData = {
    title : "",
    description : "",
    imageURL : "",
    prepTime: "",
    cookTime : "",
    servings : "",
    difficulty: 0,
    categoryId: "",
}

export const useRecipeDraft = () => {

    const [form,setForm] = useState(()=>loadDraft()?.form ?? initialForm);
    const [ingredient,setIngredient] = useState<IngredientInput[]>(()=>loadDraft()?.ingredient ?? []);
    const [steps,setSteps] = useState<StepInput[]>(()=>loadDraft()?.steps ?? []);

    useEffect(()=> {
            saveDraft({form,ingredient,steps});
        },[form,ingredient,steps])

    const resetDraft = () => {
        setForm(initialForm);
        setIngredient([]);
        setSteps([]);
        clearDraft();
};

    const handleChange = (event : ChangeEvent<HTMLInputElement|HTMLTextAreaElement>) =>{
        const {name,value} = event.target
        setForm({...form, [name]:value });
    }

    const setDifficulty = (value : number | null) => {
        setForm({...form, difficulty: value ?? form.difficulty});
    }

    const addIngredient = () => {
        setIngredient([...ingredient,{key:Date.now(),name :"",quantity:"",unit:""}]);
    }

    const removeIngredient = (key : number) => {
        setIngredient(ingredient.filter((i)=> i.key!==key));
    }

    const updateIngredient = (key : number, field : IngredientField, value : string) => {
        setIngredient(ingredient.map((i)=>i.key === key ? {...i,[field]:value} : i));
    }

    const addStep = () => {
        setSteps([...steps,{key:Date.now(),text:""}])
    }

    const updateStep = (key : number, value : string) => {
        setSteps(steps.map((s)=>s.key === key ? {...s,text:value} : s));
    }

    const removeStep = (key : number) => {
        setSteps(steps.filter((s)=>s.key !== key ));
    }

    const moveStep = (index : number, direction : -1|1 ) => {
        const target = index+direction;
        const copy = [...steps];
        const temp = copy[target];
        copy[target] = copy[index];
        copy[index] = temp;
        
        setSteps(copy);

    }
    return {form,ingredient,steps,resetDraft,handleChange,setDifficulty,addIngredient,removeIngredient,updateIngredient,addStep,updateStep,removeStep,moveStep}
} 
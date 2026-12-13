import { useEffect, useState, type ChangeEvent, type SubmitEvent } from "react"
import { categories } from "../data/categories";
import { Button, MenuItem, Rating, Stack, TextField, Typography } from "@mui/material";
import type { NewRecipe } from "../models/recipe";
import { clearDraft, loadDraft, saveDraft } from "../utils/storage";

export interface IngredientInput {
    key : number,
    name : string,
    quantity : string,
    unit : string
}
type IngredientField = "name" | "quantity" | "unit";
export interface StepInput {
    key : number,
    text : string
}
export interface RecipeFormData {
    title : string,
    description : string,
    imageURL : string,
    prepTime:string,
    cookTime : string,
    servings : string,
    difficulty: number,
    categoryId: string
};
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

export interface RecipeFormProps {
    onAdd : (recipe : NewRecipe) => void
}

const RecipeForm = ({onAdd}: RecipeFormProps) => {

    const [form,setForm] = useState(()=>loadDraft()?.form ?? initialForm);
    const [submitted,setSumbitted] = useState(false);
    const [ingredient,setIngredient] = useState<IngredientInput[]>(()=>loadDraft()?.ingredient ?? []);
    const [steps,setSteps] = useState<StepInput[]>(()=>loadDraft()?.steps ?? []);

    useEffect(()=> {
        saveDraft({form,ingredient,steps});
    },[form,ingredient,steps])

    const titleError = form.title.trim().length<3;
    const prepTimeError = form.prepTime === "" || Number(form.prepTime) <0;
    const servingsError = form.servings === ""|| Number(form.servings)<=0;
    const cookTimeError = Number(form.cookTime)<0; 
    const categoryError = form.categoryId === "";
    const ingredientError = !ingredient.some((i)=>i.name.trim().length!==0 && Number(i.quantity)>0);
    const stepError = !steps.some((s)=>s.text.trim().length>0);

    const valid = !titleError && !prepTimeError && !servingsError && !cookTimeError && !categoryError && !ingredientError && !stepError;

    
    const handleSubmit = (e : SubmitEvent<HTMLFormElement>) =>{
        e.preventDefault();
        setSumbitted(true);

        const sumbitForm = {
            title : form.title,
            description : form.description,
            imageUrl : form.imageURL,
            prepTime: Number(form.prepTime),
            cookTime : Number(form.cookTime),
            servings : Number(form.servings),
            difficulty: Number(form.difficulty),
            categoryId: Number(form.categoryId),
            ingredients: ingredient.map((i)=>{
                return {
                    name : i.name,
                    quantity : Number(i.quantity),
                    unit : i.unit
                }
            }),
            steps: steps.map((s)=>(
                s.text
            )),
            tags : []
        }
        if(!valid) return ; 

        onAdd(sumbitForm)
        setForm(initialForm);
        setSumbitted(false);
        setIngredient([]);
        setSteps([]);
        clearDraft();
    }
    const handleChange = (event : ChangeEvent<HTMLInputElement|HTMLTextAreaElement>) =>{
        const {name,value} = event.target
        setForm({...form, [name]:value });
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
    const handleClearDraft = () => {
        setForm(initialForm);
        setIngredient([]);
        setSteps([]);
        setSumbitted(false);
        clearDraft();
};

    return (
        <Stack component="form" spacing={1} onSubmit={handleSubmit}>
            <TextField label="Titre" name="title" value={form.title} onChange={handleChange}
            error={submitted && titleError}
            helperText={(submitted && titleError) ? "Au moins 3 caractères":""}
            ></TextField>
            
            <TextField label="Description" name="description" value={form.description} onChange={handleChange}></TextField>
            <TextField label="image" name="imageURL"value={form.imageURL} onChange={handleChange}></TextField>
            <TextField label="Temps de préparation" name="prepTime"value={form.prepTime} onChange={handleChange}
            error={submitted && prepTimeError}
            helperText={(submitted && prepTimeError) ? "Le temps doit être positif": ""}
            ></TextField>
           
            <TextField label="Temps de cuisson" name="cookTime"value={form.cookTime} onChange={handleChange} 
            error={submitted && cookTimeError}
            helperText={(submitted && cookTimeError) ? "Le temps de cuisson doit être positif": ""}
            ></TextField>
            <TextField label="Portions" name="servings"value={form.servings} onChange={handleChange}
            error={submitted && servingsError}
            helperText={(submitted && servingsError) ? "Au moins 1 portions":""}
            ></TextField>
            
            <Rating value={form.difficulty} max={5} onChange={(_,newValue) => setForm({...form,difficulty:newValue ??form.difficulty})}></Rating>
            <TextField select label="Catégorie" name="categoryId" value={form.categoryId} onChange={handleChange} 
            error={submitted && categoryError}
            helperText={(submitted && categoryError) ? "La catégorie doit être choisie": ""}>

                {categories.map((c)=> 
                    <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>
                )}
            </TextField>
            {ingredient.map((i) => (
            <Stack key={i.key} direction="row" spacing={1}>
                <TextField
                 label="Ingrédient"
                value={i.name}
                onChange={(e) => updateIngredient(i.key, "name", e.target.value)} />
            <TextField
            label="Quantité"
            type="number"
            value={i.quantity}
            onChange={(e) => updateIngredient(i.key, "quantity", e.target.value)}
            />
            <TextField
            label="Unité"
            value={i.unit}
            onChange={(e) => updateIngredient(i.key, "unit", e.target.value)}
            />
            <Button onClick={() => removeIngredient(i.key)}>Retirer</Button>
            </Stack>
        ))}
        <Button variant="outlined" onClick={addIngredient}>Ajouter un ingrédient</Button>
        {submitted && ingredientError && (
        <Typography color="error">
            Il faut au moins un ingrédient avec un nom et une quantité positive.
        </Typography>
        )}

        {steps.map((s,index) => (
        <Stack key={s.key} direction="row" spacing={1}>
            <TextField
            label="Étape"
            multiline
            value={s.text}
            onChange={(e) => updateStep(s.key, e.target.value)}
            />
            <Button onClick={() => moveStep(index, -1)} disabled={index===0}>Monter</Button>
            <Button onClick={() => moveStep(index, 1)} disabled={index===steps.length-1}>Descendre</Button>
            <Button onClick={() => removeStep(s.key)}>Retirer</Button>
        </Stack>
        ))}
        <Button onClick={addStep} variant="contained">Ajouter une étape</Button>
        {submitted && stepError && (
        <Typography color="error">Il faut au moins une étape non vide.</Typography>
        )}

        <Button color="error" variant="outlined" onClick={()=>handleClearDraft()}>Effacer le brouillon</Button>
        <Button type="submit" variant="contained">Créer</Button>
        </Stack>
        )
    };

export default RecipeForm;
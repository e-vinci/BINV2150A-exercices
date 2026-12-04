import { useState, type ChangeEvent, type SubmitEvent } from "react"
import { categories } from "../data/categories";
import { Button, MenuItem, Rating, Stack, TextField } from "@mui/material";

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

const RecipeForm = () => {

    const [form,setForm] = useState(initialForm);
    const [submitted,setSumbitted] = useState(false);

    const titleError = form.title.trim().length<3;
    const prepTimeError = form.prepTime === "" || Number(form.prepTime) <0;
    const servingsError = form.servings === ""|| Number(form.servings)<=0;
    const cookTimeError = Number(form.cookTime)<0; 
    const categoryError = form.categoryId === "";
    const valid = !titleError && !prepTimeError && !servingsError && !cookTimeError && !categoryError;
    
    const handleSubmit = (e : SubmitEvent<HTMLFormElement>) =>{
        e.preventDefault();
        setSumbitted(true);

        const sumbitForm = {
            title : form.title,
            description : form.description,
            imageURL : form.imageURL,
            prepTime: Number(form.prepTime),
            cookTime : Number(form.cookTime),
            servings : Number(form.servings),
            difficulty: Number(form.difficulty),
            categoryId: Number(form.categoryId),
        }
        if(!valid) return ; 

        console.log(sumbitForm);
        setForm(initialForm);
        setSumbitted(false);
    }
    const handleChange = (event : ChangeEvent<HTMLInputElement|HTMLTextAreaElement>) =>{
        const {name,value} = event.target
        setForm({...form, [name]:value });
    }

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
            <Button type="submit">Créer</Button>

        </Stack>
    )
};

export default RecipeForm;
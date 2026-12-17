import { useState, type SubmitEvent } from "react"
import { Button, MenuItem, Rating, Stack, TextField, Typography } from "@mui/material";
import type { NewRecipe, Recipe } from "../models/recipe";
import { recipeToDraft, useRecipeDraft } from "../hooks/useRecipeDraft";
import type { Category } from "../models/category";


export interface RecipeFormProps {
    onAdd : (recipe : NewRecipe) => Promise<void>,
    categories : Category[],
    initialRecipe? : Recipe
}

const RecipeForm = ({onAdd,categories,initialRecipe}: RecipeFormProps) => {
    const {form,ingredient,steps,resetDraft,handleChange,setDifficulty,addIngredient,removeIngredient,updateIngredient,addStep,updateStep,removeStep,moveStep} = useRecipeDraft(initialRecipe ? recipeToDraft(initialRecipe) : undefined);
    const [submitted,setSumbitted] = useState(false);


    const titleError = form.title.trim().length<3;
    const prepTimeError = form.prepTime === "" || Number(form.prepTime) <0;
    const servingsError = form.servings === ""|| Number(form.servings)<=0;
    const cookTimeError = Number(form.cookTime)<0; 
    const categoryError = form.categoryId === "";
    const ingredientError = !ingredient.some((i)=>i.name.trim().length!==0 && Number(i.quantity)>0);
    const stepError = !steps.some((s)=>s.text.trim().length>0);

    const valid = !titleError && !prepTimeError && !servingsError && !cookTimeError && !categoryError && !ingredientError && !stepError;

    
    const handleSubmit = async(e : SubmitEvent<HTMLFormElement>) =>{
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
            tags : initialRecipe ? initialRecipe.tags : []
        }
        if(!valid) return ; 

        await onAdd(sumbitForm);
        if (!initialRecipe) resetDraft();
        setSumbitted(false);
    }

   
    const handleClearDraft = () => {
        resetDraft();
        setSumbitted(false);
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
            
            <Rating value={form.difficulty} max={5} onChange={(_,newValue) => setDifficulty(newValue)}></Rating>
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

        {!initialRecipe && <Button color="error" variant="outlined" onClick={()=>handleClearDraft()}>Effacer le brouillon</Button>}
        <Button type="submit" variant="contained">{initialRecipe ? "Enregistrer" : "Créer"}</Button>
        </Stack>
        )
    };

export default RecipeForm;
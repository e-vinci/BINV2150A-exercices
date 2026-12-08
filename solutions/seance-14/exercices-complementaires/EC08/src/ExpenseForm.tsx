import { useState, type SubmitEvent } from "react"
import { categories, type Category, type NewExpense } from "./models/expense";
import { Button, MenuItem, Stack, TextField } from "@mui/material";

export interface ExpenseFormData {
    label: string,
    amount: string,
    category: Category
}
const initialForm  : ExpenseFormData = {
    label :"",
    amount : "",
    category : "Alimentation"
}
export interface ExpenseFormProps {
    onAdd: (expense : NewExpense) =>void
}

const ExpenseForm = ({onAdd}:ExpenseFormProps) => {

const [form,setForm] = useState(initialForm);
const [submitted,setSubmitted] = useState(false);

const labelError = form.label.trim().length===0;
const amountError = Number(form.amount)<=0
const valid = !labelError && !amountError; 

const handleSubmit = (event : SubmitEvent<HTMLFormElement>) =>{
    event.preventDefault();
    setSubmitted(true);
    if(!valid){
        return;
    }
    const expense ={
        label : form.label,
        amount : Number(form.amount),
        category : form.category
    }
    onAdd(expense);
    setForm(initialForm);
    setSubmitted(false);
    
}
return (
    <Stack  spacing={1} direction="row" component="form" onSubmit={(e)=>handleSubmit(e)}>
    <TextField label="Libellé" value={form.label} onChange={(e)=>setForm({...form,label:e.target.value})}
    error={submitted && labelError}
    helperText={submitted && labelError ? "Le libellé ne doit pas être vide" : ""} ></TextField>
    <TextField label="Amount" type="number" value={form.amount} onChange={(e)=>setForm({...form,amount:e.target.value})}
    error={submitted && amountError}
    helperText={submitted && amountError ? "Le montant doit être strictement positif" : ""} ></TextField>
    <TextField select label="Category"  value={form.category} onChange={(e)=>setForm({...form,category:e.target.value as Category})}>
        {categories.map((c)=>(
            <MenuItem key={c} value={c}>{c}</MenuItem>
        ))}
    </TextField>
    <Button type="submit" variant="contained">Créer</Button>
    </Stack>
)
};
export default ExpenseForm;
import { Grid } from "@mui/material";
import type { Expense } from "./models/expense";
import ExpenseItem from "./ExpenseItem";

export interface ExpenseListProps {
    expenses : Expense[];
    onDelete : (id : number) => void
} 
const ExpenseList = ({expenses,onDelete}:ExpenseListProps) =>{
    
    return(
        <Grid container spacing={2}>
            {expenses.map((m)=>(
                <Grid key={m.id} size={{xs:12,sm:6,md:4}}>
                <ExpenseItem expense={m} onDelete={onDelete}/>
                </Grid>
            ))}
        </Grid>
    )
};
export default ExpenseList;
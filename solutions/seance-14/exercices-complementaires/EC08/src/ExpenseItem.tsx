import { Button, Paper, Stack, Typography } from "@mui/material"
import type { Expense } from "./models/expense"

export interface ExpenseItemProps {
    expense : Expense
    onDelete : (id:number) =>void
}
const ExpenseItem = ({expense,onDelete}:ExpenseItemProps) => {
    return(
    <Paper sx={{p:2}}>    
        <Stack>
        <Typography>{expense.label}</Typography>
        <Typography>{expense.category}</Typography>
        <Typography>{expense.amount} €</Typography>
        <Button onClick={()=>onDelete(expense.id)}>Supprimer</Button>

        </Stack>
    
    </Paper>
    )

};
export default ExpenseItem;
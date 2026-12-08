import { Stack, Typography } from "@mui/material";
import { categories, type Category, type Expense } from "./models/expense";

export interface SummaryProps{
    expenses : Expense[],
    filtered : Expense[]
}

const Summary = ({expenses,filtered}:SummaryProps) => {
const resultat = filtered.length;
let somme = 0;
for (const f of filtered) {
    somme+=f.amount;
}
const totalFor = (category: Category) => {
let total = 0;
for (const e of expenses) {
    if (e.category === category) {
      total += e.amount;
    }
  }
  return total;
};


    return (
    <Stack>
        <Typography> {resultat !==0 ? `Dépenses : ${resultat}`: "Aucune dépense trouvée"}</Typography>
        <Typography>Total des dépenses :{somme} €</Typography>
        {categories.map((c)=>(
            <Typography key={c}>Total pour la catégorie {c} : {totalFor(c)} €</Typography>
        ))}
    </Stack>

    )
};
export default Summary;
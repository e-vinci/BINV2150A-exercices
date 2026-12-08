import { useState } from "react";
import type { Category, Expense, NewExpense } from "./models/expense";
import ExpenseForm from "./ExpenseForm";
import ExpenseList from "./ExpenseList";
import CategoryFilter from "./CategoryFilter";
import Summary from "./Summary";
import SearchBar from "./SearchBar";
import { Stack } from "@mui/material";

const App = () => {
  const [expenses,setExpense] = useState<Expense[]>([]);
  const [selectedCategory,setSelectedCategory] = useState<Category|null>(null);
  const [search, setSearch] = useState("");

  const addExpense = (newExpense : NewExpense) =>{
    const expense : Expense= {...newExpense,id:Date.now()};
    setExpense([...expenses,expense])
  };

  const deleteExpense = (id : number ) =>{
    setExpense(expenses.filter((f)=>f.id!==id));
  };
const filtered = expenses.filter((f)=>(selectedCategory===null || f.category===selectedCategory) &&
              (f.label.toLowerCase().includes(search.toLowerCase())));
  return (
    <Stack spacing={3} sx={{ p: 2 }}>
     <ExpenseForm onAdd={addExpense} />
     <SearchBar value={search} onChange={setSearch} />
     <CategoryFilter value={selectedCategory} onChange={setSelectedCategory} />
     <ExpenseList expenses={filtered} onDelete={deleteExpense} />
     <Summary expenses={expenses} filtered={filtered}/>
    </Stack>
  )
};

export default App;
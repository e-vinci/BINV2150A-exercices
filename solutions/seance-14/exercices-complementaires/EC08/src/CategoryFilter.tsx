import { Button, Stack } from "@mui/material";
import { categories, type Category } from "./models/expense";

export interface CategoryFilterProps{
    value : Category | null,
   onChange: (category: Category | null) => void
}
const CategoryFilter = ({value,onChange}:CategoryFilterProps) => {
    return(
        <Stack direction="row">
            <Button  disabled={value===null} onClick={()=>onChange(null)}>Tout</Button>
            {categories.map((c)=>(
                <Button key={c}
                disabled={value===c} onClick={()=>onChange(c)}>{c}</Button>
            ))}
        </Stack>
    )
};
export default CategoryFilter;
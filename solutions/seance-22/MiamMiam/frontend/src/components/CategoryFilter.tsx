import { Chip, Stack } from "@mui/material"
import type { Category } from "../models/category";

export interface CategoryFilterProps {
    value : number | null,
    onChange: (id : number | null) => void,
    categories : Category[]
}

const CategoryFilter = ({value,onChange,categories}:CategoryFilterProps) => {
    return(
        <Stack direction="row" spacing={1}>
            <Chip label="Tout" variant={value===null ? "filled" : "outlined"} onClick={()=>onChange(null)}/>
            {categories.map((c)=>
            <Chip key={c.id}
            label={c.name} variant={value===c.id ? "filled" : "outlined"} onClick={()=>onChange(c.id)} />
            )}
        </Stack>
    )
};
export default CategoryFilter;
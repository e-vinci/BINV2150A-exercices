import { Chip, Stack } from "@mui/material"
import { categories } from "../data/categories"

export interface CategoryFilterProps {
    value : number | null,
    onChange: (id : number | null) => void
}

const CategoryFilter = ({value,onChange}:CategoryFilterProps) => {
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
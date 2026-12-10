import { TextField } from "@mui/material"

export interface SearchBarProps {
    value : string,
    onChange : (texte : string) => void
}
const SearchBar  = ({value,onChange}: SearchBarProps) => {

    return(
        <TextField label="Rechercher" value={value} onChange={(e)=>onChange(e.target.value)}></TextField>
    )
};

export default SearchBar;
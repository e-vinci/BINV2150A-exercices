// SOLUTION S24 - fichier ajouté (état du projet après les séances 07 à 23)
import { TextField } from "@mui/material";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

/** Champ contrôlé par son parent : aucun état propre (séance 14) */
const SearchBar = ({ value, onChange }: SearchBarProps) => (
  <TextField
    label="Rechercher une recette"
    value={value}
    onChange={(event) => onChange(event.target.value)}
    fullWidth
  />
);

export default SearchBar;

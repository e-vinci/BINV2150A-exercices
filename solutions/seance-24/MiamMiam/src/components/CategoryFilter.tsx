// SOLUTION S24 - fichier ajouté (état du projet après les séances 07 à 23)
import { Chip } from "@mui/material";
import type { Category } from "../models/category";

interface CategoryFilterProps {
  categories: Category[];
  selectedId: number | null; // null : toutes les catégories
  onSelect: (categoryId: number | null) => void;
}

const CategoryFilter = ({ categories, selectedId, onSelect }: CategoryFilterProps) => (
  <>
    <Chip label="Toutes" color={selectedId === null ? "primary" : "default"} onClick={() => onSelect(null)} />
    {categories.map((category) => (
      <Chip
        key={category.id}
        label={category.name}
        color={selectedId === category.id ? "primary" : "default"}
        onClick={() => onSelect(category.id)}
      />
    ))}
  </>
);

export default CategoryFilter;

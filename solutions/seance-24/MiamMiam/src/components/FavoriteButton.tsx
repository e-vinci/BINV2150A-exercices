// SOLUTION S24 - fichier ajouté (état du projet après les séances 07 à 23)
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { IconButton } from "@mui/material";

interface FavoriteButtonProps {
  isFavorite: boolean;
  onToggle: () => void;
}

/** Composant contrôlé : l'état des favoris est dans useFavorites, pas dans le bouton (séance 14) */
const FavoriteButton = ({ isFavorite, onToggle }: FavoriteButtonProps) => (
  <IconButton
    color="primary"
    aria-label={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
    onClick={onToggle}
  >
    {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
  </IconButton>
);

export default FavoriteButton;

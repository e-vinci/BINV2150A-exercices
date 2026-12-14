import { Favorite, FavoriteBorder } from "@mui/icons-material";
import { IconButton } from "@mui/material";

export interface FavoriteButtonProps {
    toggleFavorite : () =>void,
    isFavorite : boolean
}
const FavoriteButton =({toggleFavorite,isFavorite}:FavoriteButtonProps)=>{

    return (
        <IconButton color={"primary"} onClick={toggleFavorite} aria-label={isFavorite ? "Retirer des favoris " : "Ajouter aux favoris"}>
            {isFavorite ? <Favorite/> : <FavoriteBorder/>}
        </IconButton>
    )
};
export default FavoriteButton;

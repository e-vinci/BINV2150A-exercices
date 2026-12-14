import { Button } from "@mui/material";
import { useEffect, useState } from "react";

const CartMessage = () => {
  const [clickedAt, setClickedAt] = useState<number | null>(null);
  useEffect(() => {
    if (clickedAt === null) return;
    const id = setTimeout(() => setClickedAt(null), 3000); 
    return () => clearTimeout(id); 
  }, [clickedAt]);

  const handleClick = () => {
    setClickedAt(Date.now());
  };

  return (
    <Button onClick={() => handleClick()}>
      {clickedAt !== null ? "Article ajouté" : "Ajouter au panier"}
    </Button>
  );
};
export default CartMessage;
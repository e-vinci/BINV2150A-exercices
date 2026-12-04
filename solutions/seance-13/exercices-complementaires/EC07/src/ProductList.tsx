import { Button, IconButton, Stack, Typography } from "@mui/material";
import { products } from "./data/product";
import { useState } from "react";
import { Add, Remove } from "@mui/icons-material";

export interface Cart {
  productId : number,
  quantity : number
}

const ProductList = () =>{
  const [cart,setCart] = useState<Cart[]>([]);
  
  const addToCart = (id : number) =>{
    const found = cart.find((c) => c.productId===id );
    if (!found){
      setCart([...cart,{productId:id,quantity:1}])
    }
    else{
      setCart(cart.map((c) => c.productId === id ? {...c,quantity:c.quantity+1} : c))
    }
  }
  const removeCart = (id: number) => {
    const prod = cart.find((c)=>c.productId===id);
    if (!prod){
      return;
    }
    setCart(cart.filter((c)=>c.productId!==id))
  }

  const removeQuantity = (id : number) => {
    const prod = cart.find((c)=>c.productId===id);
    if (!prod){
      return;
    }
    if (prod.quantity===1){
      removeCart(id);
      return;
    }
    setCart(cart.map((c)=>c.productId===id ? {...c,quantity:c.quantity-1}:c))

  }

  let total = 0;
  for (const c of cart) {
    const prod = products.find((p) => p.id === c.productId);
    if (prod) total += c.quantity * prod.price;
  }
  return (
    <Stack spacing={1}>
      {products.map((p) => (
       <Stack key={p.id} direction="row" spacing={2}>
         <Typography>{p.id}</Typography>
         <Typography>{p.name}</Typography>
         <Typography>{p.price} €</Typography>
          <Button onClick={()=>addToCart(p.id)}>Ajouter au panier</Button>
      </Stack>
    ))}

    {cart.map((c)=> {
    const prod = products.find((p) => p.id===c.productId);
    if (!prod) {
      return null;
    }
    
    return (
      <Stack key={c.productId} direction="row" spacing={2}>
         <Typography>{prod?.name}</Typography>
         <Typography>Quantité : {c.quantity}</Typography>
        <Typography>Prix total : {Math.round(c.quantity*prod?.price*100)/100} €</Typography>
        <IconButton aria-label="Ajouter un exemplaire" onClick={()=>addToCart(prod.id)}> <Add/> </IconButton>
        <IconButton aria-label="Supprimer un exemplaire" onClick={()=>removeQuantity(prod.id)}> <Remove/> </IconButton>
        <Button onClick={()=>removeCart(prod.id)}>Retirer</Button>
      </Stack>
    )})}
    
    {cart.length > 0 ? (
  <Typography>Total du panier : {Math.round(total * 100) / 100} €</Typography>
  ) : (
  <Typography>Votre panier est vide.</Typography>
  )}
  </Stack>
);
};
export default ProductList;
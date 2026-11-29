import { useEffect, useState } from "react";

const AddToCart = () => {
  const [showMessage, setShowMessage] = useState(false);
  const [clicks, setClicks] = useState(0);

  useEffect(() => {
    if (clicks === 0) return; // aucun clic : rien à programmer
    const timeoutId = setTimeout(() => setShowMessage(false), 3000);
    return () => clearTimeout(timeoutId);
  }, [clicks]);

  const handleClick = () => {
    setShowMessage(true);
    setClicks((prev) => prev + 1);
  };

  return (
    <section>
      <h2>Panier</h2>
      <button onClick={handleClick}>Ajouter au panier</button>
      {showMessage && <p>Article ajouté</p>}
    </section>
  );
};

export default AddToCart;
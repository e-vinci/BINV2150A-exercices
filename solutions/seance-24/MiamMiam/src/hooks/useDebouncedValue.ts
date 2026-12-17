// SOLUTION S24 - fichier ajouté (état du projet après les séances 07 à 23)
import { useEffect, useState } from "react";

/** La valeur, mais seulement après `delay` ms sans changement (debounce, séances 18 et 19) */
export const useDebouncedValue = <T>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timeoutId = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timeoutId); // nouvelle frappe avant la fin du délai : le timer précédent est annulé
  }, [value, delay]);

  return debouncedValue;
};

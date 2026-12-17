// ===== SOLUTION EC04 - étape 3 : fichier ajouté (tout le fichier est de la solution) =====
// Les prix sont des nombres dans les props (14.5), le format d'affichage ("14.50 €") est décidé à un seul endroit.
// toFixed(2) garde toujours deux décimales : 14.5 -> "14.50", 16 -> "16.00".
export const formatPrice = (price: number) => `${price.toFixed(2)} €`;

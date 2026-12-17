// ===== SOLUTION EC04 - étape 3 : composant ajouté (tout le fichier est de la solution) =====
// Bloc unique dans la page : pas besoin de props, le contenu est écrit directement.
const SiteHeader = () => {
  return (
    <header className="site-header">
      <h1>Le Comptoir MiamMiam</h1>
      <p className="tagline">Cuisine maison, produits de saison</p>
      <p className="address">Rue de l'Exemple 12, 1000 Bruxelles</p>
    </header>
  );
};

export default SiteHeader;

// ===== SOLUTION EC04 - étape 3 : App réécrit (le contenu d'exemple généré par Vite a été remplacé) =====
// App ne contient plus que les DONNÉES de la carte : le JSX de chaque bloc répété est écrit une seule fois,
// dans son composant. Changer l'apparence d'un plat = modifier Dish.tsx, et les 10 plats suivent.
import SiteHeader from "./components/SiteHeader";
import InfoBox from "./components/InfoBox";
import MenuSection from "./components/MenuSection";
import FormulaCard from "./components/FormulaCard";
import Dish from "./components/Dish";
import SiteFooter from "./components/SiteFooter";

const App = () => {
  return (
    <div className="page">
      <SiteHeader />

      <main>
        <InfoBox variant="info" title="Fait maison">
          Tous nos plats sont préparés sur place, chaque jour, avec des produits de producteurs locaux.
        </InfoBox>

        <MenuSection title="Formules du midi" subtitle="Du lundi au vendredi, de 12h à 14h">
          <div className="formulas">
            <FormulaCard name="Formule Express" price={14.5}>
              <li>Plat du jour</li>
              <li>Café ou thé</li>
            </FormulaCard>
            <FormulaCard name="Formule Complète" price={19.9} ribbon="Le plus choisi">
              <li>Entrée du jour</li>
              <li>Plat du jour</li>
              <li>Dessert du jour</li>
            </FormulaCard>
          </div>
        </MenuSection>

        <MenuSection title="Entrées">
          <Dish
            name="Velouté de potimarron"
            price={7.5}
            description="Crème de potimarron, graines de courge torréfiées et huile de noisette."
            isVeggie
          />
          {/* "isVeggie" seul équivaut à isVeggie={true} */}
          <Dish
            name="Tartare de saumon"
            price={9.9}
            description="Saumon frais, avocat, citron vert et coriandre."
            isNew
          />
          <Dish name="Planche du Comptoir" price={16} note="Pour 2 personnes" />
        </MenuSection>

        <MenuSection title="Plats" subtitle="Servis avec une garniture au choix">
          <Dish
            name="Pâtes Carbonara"
            price={13.5}
            description="La vraie recette romaine : guanciale, pecorino, jaune d'oeuf et poivre noir."
          />
          <Dish
            name="Curry de légumes"
            price={14}
            description="Légumes de saison, lait de coco, riz basmati."
            isVeggie
            isSpicy
          />
          <Dish
            name="Burger du chef"
            price={15.5}
            oldPrice={18}
            description="Boeuf de race locale, cheddar affiné, oignons confits, frites maison."
            note="Prix spécial cette semaine"
          />
          <Dish
            name="Dos de cabillaud"
            price={19}
            description="Cabillaud rôti, purée de céleri et beurre blanc."
            isNew
          />
        </MenuSection>

        <MenuSection title="Desserts">
          <Dish name="Mousse au chocolat" price={6.5} description="Chocolat noir 70 %, fleur de sel." isVeggie />
          <Dish name="Tarte Tatin" price={7} description="Pommes caramélisées, crème fraîche épaisse." isVeggie />
          <Dish
            name="Café gourmand"
            price={8.5}
            description="Un café accompagné de trois mini-desserts du jour."
            isVeggie
            isNew
          />
        </MenuSection>

        <InfoBox variant="warning" title="Allergènes">
          La liste des allergènes de chaque plat est disponible sur demande. Signalez toute allergie à notre équipe
          avant de commander.
        </InfoBox>
      </main>

      <SiteFooter />
    </div>
  );
};

export default App;

<!-- SOLUTION EC-Context - étape 1 : fichier ajouté -->
# EC-Context : thème et langue avec React Context

Solution de l'exercice complémentaire de la séance complémentaire « React Context ».
Projet Vite + React + TypeScript + MUI, sans backend, configuration reprise de `code-fourni/frontend-boilerplate` (sans react-router).

## Lancement

```bash
npm install
npm run dev     # http://localhost:5173
npm run lint
npm run build
```

## Où trouver chaque étape

Chaque partie de la solution porte un commentaire `SOLUTION EC-Context - étape N` (Ctrl+F).

| Étape | Fichiers |
|-------|----------|
| 1. Projet Vite + React + TS + MUI | `package.json`, `index.html`, `vite.config.ts`, `tsconfig*.json`, `src/main.tsx`, `src/App.tsx` |
| 2. Thème | `src/contexts/ColorModeContext.ts`, `src/contexts/ColorModeProvider.tsx`, `src/hooks/useColorModeContext.ts`, `src/components/Header.tsx` (AppBar), `src/components/ColorModeToggle.tsx` |
| 3. Langue | `src/translations.ts`, `src/contexts/LanguageContext.ts`, `src/contexts/LanguageProvider.tsx`, `src/hooks/useLanguageContext.ts`, `src/components/LanguageSelector.tsx` ; textes traduits dans `Header`, `ColorModeToggle`, `LanguageSelector` et `Welcome` |
| 4. Trois fichiers par contexte | `contexts/XContext.ts` (createContext + type), `contexts/XProvider.tsx` (fournisseur), `hooks/useXContext.ts` (lecture, erreur sans fournisseur) |

## Fichiers sans commentaire possible (JSON)

- `package.json` : copie du boilerplate, nom `ec-context`, sans `react-router`
- `package-lock.json` : généré par `npm install`
- `.oxlintrc.json` : copie du boilerplate, inchangée

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import AuthProvider from "./contexts/AuthProvider"; // SOLUTION Context - étape 2

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* SOLUTION Context - étape 2 : le fournisseur entoure App, qui lit lui aussi le contexte (token) */}
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
);

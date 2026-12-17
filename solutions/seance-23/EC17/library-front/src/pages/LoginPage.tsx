// SOLUTION EC17 - étape 4 : fichier ajouté (page « /login », reprise du boilerplate frontend ; après succès, retour à la liste des livres)
import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { useNavigate } from "react-router";
import { errorMessage } from "../utils/errors";

interface LoginPageProps {
  onLogin: (email: string, password: string) => Promise<void>;
}

const LoginPage = ({ onLogin }: LoginPageProps) => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState<string | null>(null);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      await onLogin(form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(errorMessage(err)); // « Email ou mot de passe incorrect » pour un 401
    }
  };

  return (
    <>
      <h1>Connexion</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Email
          <input type="email" name="email" value={form.email} onChange={handleChange} required />
        </label>
        <label>
          Mot de passe
          <input type="password" name="password" value={form.password} onChange={handleChange} required />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit">Se connecter</button>
      </form>
    </>
  );
};

export default LoginPage;

import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";

interface LoginPageProps {
  onLogin: (email: string, password: string) => Promise<void>;
}

const LoginPage = ({ onLogin }: LoginPageProps) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    try {
      await onLogin(email, password);
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inconnue");
    }
  };

  return (
    <>
      <h1>Connexion</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Email :
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label>
          Mot de passe :
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <button type="submit">Se connecter</button>
        {error !== "" && <p>{error}</p>}
      </form>
      <p>
        Pas de compte ? <Link to="/register">S'inscrire</Link>
      </p>
    </>
  );
};

export default LoginPage;
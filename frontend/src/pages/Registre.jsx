import { useState } from "react";
import InputField from "../components/InputField";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api";

export default function Registre() {
  const navigate = useNavigate();

  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!nom.trim() || !email.trim() || !password.trim()) {
      return toast("Veuillez remplir les champs");
    }

    try {
      const res = await api.post(`auth/inscription`, {
        nom,
        email,
        password,
      });
      toast.success(res.data.message);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("username", res.data.user.nom);
      navigate("/");
    } catch (error) {
      if (error.response?.status === 409) {
        toast(error.response.data.message);
      } else {
        toast.error("Une erreur est survenue");
        console.error(error);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-200">
      <div className="bg-white rounded-xl shadow-lg p-5 w-full max-w-sm">
        <h1 className="text-2xl font-semibold text-center mb-2">Inscription</h1>
        <form onSubmit={handleSubmit}>
          <div className="space-y-3">
            <InputField
              type={"text"}
              label={"Nom"}
              value={nom}
              onChange={(e) => setNom(e.target.value)}
            />
            <InputField
              type={"email"}
              label={"Email"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <InputField
              type={"password"}
              label={"Mot de passe"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-secondary w-full mt-3">
            S'inscrire
          </button>
        </form>
        <div className="text-center mt-1">
          Déjà un compte ?{" "}
          <Link to={"/connexion"} className="link link-secondary">
            connectez-vous
          </Link>
        </div>
      </div>
    </div>
  );
}

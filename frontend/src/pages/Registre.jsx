import React, { useState } from "react";
import InputField from "../components/InputField";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Registre() {
  const navigate = useNavigate();

  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nom.trim() || !email.trim() || !password.trim()) {
      return toast("Veuillez remplir les champs");
    }

    fetch("http://localhost:4000/api/auth/inscription", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nom, email, password }),
    })
      .then(async (res) => {
        const data = await res.json();

        if (res.status === 409) {
          toast(data.message);
        } else if (res.status === 201) {
          localStorage.setItem("token", data.token);
          localStorage.setItem("username", data.user.nom);
          toast.success(data.message);
          navigate("/");
        } else {
          toast.error(data.message || "Erreur inconnue");
        }
      })
      .catch((err) => {
        toast.error("Une erreur est survenue");
        console.error(err);
      });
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

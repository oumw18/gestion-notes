import React from "react";

export default function Navbar() {
  const username = localStorage.getItem("username");

  const deconnexion = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    window.location.replace("/connexion");
  };

  return (
    <header className="navbar bg-base-100 shadow-sm">
      <div className="flex-1">
        <a className="btn btn-ghost text-xl">Gestion Notes</a>
      </div>
      <nav className="dropdown dropdown-end">
        <div tabIndex={0} role="button" className="btn btn-ghost avatar">
          {username ?? "Test"}
        </div>
        <ul
          tabIndex={0}
          className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
        >
          <li>
            <a className="justify-between">
              Profile
              <span className="badge">New</span>
            </a>
          </li>
          <li>
            <a>Settings</a>
          </li>
          <li onClick={deconnexion}>
            <a>Déconnecter</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

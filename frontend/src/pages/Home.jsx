import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import InputField from "../components/InputField";
import CardNote from "../components/CardNote";
import toast from "react-hot-toast";

export default function Home() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [notes, setNotes] = useState([]);
  const [titre, setTitre] = useState("");
  const [contenu, setContenu] = useState("");
  const [noteEdit, setNoteEdit] = useState(null);

  useEffect(() => {
    if (!token) {
      navigate("/connexion");
    }
  });

  const fetchNote = () => {
    fetch("http://localhost:4000/api/note/mes-notes", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setNotes(data.notes);
        console.log("notes: ", data.notes);
      })
      .catch((err) => {
        toast.error("Une erreur est survenue");
        console.error(err);
      });
  };

  useEffect(() => {
    fetchNote();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const creationNote = async (e) => {
    e.preventDefault();

    if (!titre.trim() || !contenu.trim()) {
      return toast("Veuillez remplir les champs");
    }

    try {
      const res = await fetch("http://localhost:4000/api/note/creation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ titre, contenu }),
      });

      const data = await res.json();

      if (res.status === 409) {
        return toast(data.message);
      }

      setTitre("");
      setContenu("");
      toast.success(data.message);
      fetchNote();
    } catch (error) {
      toast.error("Une erreur est survenue");
      console.error(error);
    }
  };

  const onDelete = (id) => {
    if (!confirm("Voulez-vous supprime cette note")) return;
    fetch(`http://localhost:4000/api/note/suppression/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        toast.success(data.message);
        fetchNote();
      })
      .catch((err) => {
        toast.error("Une erreur est survenue");
        console.error(err);
      });
  };

  const onEdit = async (e, id) => {
    e.preventDefault();

    if (!titre.trim() || !contenu.trim()) {
      return toast("Veuillez remplir le champs");
    }

    try {
      const res = await fetch(`http://localhost:4000/api/note/modifier/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ titre, contenu }),
      });

      const data = await res.json();

      if (res.status === 409) {
        return toast(data.message);
      }

      setNoteEdit(null);
      setTitre("");
      setContenu("");
      toast.success(data.message);
      fetchNote();
      // console.log(data)
    } catch (error) {
      toast.error("Une erreur est survenue");
      console.error(error);
    }
  };

  useEffect(() => {
    if (noteEdit) {
      setTitre(noteEdit.titre);
      setContenu(noteEdit.contenu);
    }
  }, [noteEdit]);

  return (
    <>
      <Navbar />
      <section className="mt-11 w-1/2 m-auto">
        <h1 className="text-2xl text-center mb-2">Ajout une note</h1>
        <form
          onSubmit={(e) => {
            noteEdit ? onEdit(e, noteEdit._id) : creationNote(e);
          }}
          className="space-y-2"
        >
          <InputField
            type={"text"}
            label={"Titre"}
            value={titre}
            onChange={(e) => setTitre(e.target.value)}
          />
          <textarea
            placeholder="liste de course..."
            className="textarea w-full bg-gray-50"
            value={contenu}
            onChange={(e) => setContenu(e.target.value)}
          ></textarea>
          <div className="flex gap-2 w-full">
            <button className="btn btn-secondary" type="submit">
              {noteEdit ? "Modifier" : "Enregistre"}
            </button>
            {noteEdit && (
              <button
                className="btn btn-outline btn-secondary"
                onClick={() => {
                  setNoteEdit(null);
                  setTitre("");
                  setContenu("");
                }}
              >
                Annuler
              </button>
            )}
          </div>
        </form>
      </section>
      <section className="mt-5 p-5 flex flex-wrap justify-center gap-5 items-center">
        {notes.map((note) => (
          <CardNote
            key={note._id}
            note={note}
            onDelete={onDelete}
            setNoteEdit={setNoteEdit}
          />
        ))}
      </section>
    </>
  );
}

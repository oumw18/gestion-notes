import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import InputField from "../components/InputField";
import CardNote from "../components/CardNote";
import toast from "react-hot-toast";
import api from "../api";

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

  const fetchNote = useCallback(async () => {
    try {
      const res = await api.get("note/mes-notes", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setNotes(res.data.notes);
      // console.log("notes: ", res.data.notes);
    } catch (error) {
      if (error.response?.status === 409) {
        toast(error.response.data.message);
      } else {
        toast.error("Une erreur est survenue");
        console.error(error);
      }
    }
  }, [token]);

  useEffect(() => {
    fetchNote();
  }, [fetchNote]);

  const creationNote = async (e) => {
    e.preventDefault();

    if (!titre.trim() || !contenu.trim()) {
      return toast("Veuillez remplir les champs");
    }

    try {
      const res = await api.post(
        "note/creation",
        {
          titre,
          contenu,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTitre("");
      setContenu("");
      toast.success(res.data.message);
      fetchNote();
    } catch (error) {
      if (error.response?.status === 409) {
        toast(error.response.data.message);
      } else {
        toast.error("Une erreur est survenue");
        console.error(error);
      }
    }
  };

  const onDelete = async (id) => {
    try {
      if (!confirm("Voulez-vous supprime cette note")) return;
      const res = await api.delete(`note/suppression/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success(res.data.message);
      fetchNote();
    } catch (error) {
      toast.error("Une erreur est survenue");
      console.error(error);
    }
  };

  const onEdit = async (e, id) => {
    e.preventDefault();

    if (!titre.trim() || !contenu.trim()) {
      return toast("Veuillez remplir le champs");
    }

    try {
      const res = await api.patch(
        `note/modifier/${id}`,
        {
          titre,
          contenu,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setNoteEdit(null);
      setTitre("");
      setContenu("");
      toast.success(res.data.message);
      fetchNote();
    } catch (error) {
      if (error.response?.status === 409) {
        toast(error.response.data.message);
      } else {
        toast.error("Une erreur est survenue");
        console.error(error);
      }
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

import Note from "../models/noteModel.js";

// POST création des notes
export const creationNote = async (req, res) => {
  const { titre, contenu } = req.body;
  const userId = req.user.userId;
  try {
    if (!titre || !contenu) {
      return res.status(400).json({ message: "Veuillez remplir les champs !" });
    }

    const existeTitre = await Note.findOne({ titre, user: userId });

    if (existeTitre) {
      return res
        .status(409)
        .json({ message: "Vous avez déjà une note avec ce titre !" });
    }

    const newNote = new Note({
      titre,
      contenu,
      user: userId,
    });

    await newNote.save();

    // On récupère la note avec les infos utilisateur peuplées
    const noteWithUser = await Note.findById(newNote._id).populate(
      "user",
      "nom email"
    );

    res
      .status(201)
      .json({ message: "Note créée avec succès", note: noteWithUser });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur : ", error });
    console.error("Erreur serveur : ", error);
  }
};

// GET récupere tous les notes
export const getAllNote = async (req, res) => {
  try {
    const notes = await Note.find().populate("user", "nom email");
    res.status(200).json({ message: "Note récupere avec succes", notes });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur : ", error });
    console.error("Erreur serveur : ", error);
  }
};

// GET récupere tous les notes d'un utilisateur
export const getUserNotes = async (req, res) => {
  const userId = req.user.userId;
  try {
    const notes = await Note.find({ user: userId }).populate(
      "user",
      "nom email"
    );
    res
      .status(200)
      .json({
        message: "Note de l'utilisateur récupere avec succes",
        notes,
      });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur : ", error });
    console.error("Erreur serveur : ", error);
  }
};

// PATCH modifier un note
export const modifierNote = async (req, res) => {
  const { titre, contenu } = req.body;
  const noteId = req.params.noteId;
  const userId = req.user.userId;

  try {
    if (!titre && !contenu) {
      return res.status(400).json({ message: "Veuillez remplir les champs !" });
    }

    const existeTitre = titre
      ? await Note.findOne({
          titre,
          user: userId,
          _id: { $ne: noteId },
        })
      : null;
    if (existeTitre) {
      return res
        .status(409)
        .json({ message: "Vous avez déjà une note avec ce titre !" });
    }

    const note = await Note.findById(noteId);

    if (!note) {
      return res.status(404).json({ message: "Note non trouvée" });
    }

    if (titre !== undefined) note.titre = titre;
    if (contenu !== undefined) note.contenu = contenu;

    const updateNote = await note.save();
    res.json({ message: "Note modifiée !", updateNote });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur : ", error });
    console.error("Erreur serveur : ", error);
  }
};

// DELETE supprime une note
export const suppressionNote = async (req, res) => {
  const noteId = req.params.noteId;
  const userId = req.user.userId;

  try {
    const note = await Note.findOne({ _id: noteId, user: userId });
    if (!note) {
      return res.status(404).json({ message: "Note non trouvée" });
    }

    await Note.deleteOne({ _id: noteId });
    res.status(200).json({ message: "Note supprimée !" });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur : ", error });
    console.error("Erreur serveur : ", error);
  }
};

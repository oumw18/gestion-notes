import User from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const Registre = async (req, res) => {
  const { nom, email, password } = req.body;

  try {
    if (!nom || !email || !password) {
      return res.status(400).json({ message: "Veuillez remplir les champs !" });
    }

    const existeUser = await User.findOne({ email });
    if (existeUser) {
      return res.status(409).json({ message: "Cet utilisateur existe !" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashPass = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      nom,
      email,
      password: hashPass,
    });

    const token = jwt.sign({ userId: newUser._id }, process.env.SECRET_KEY, {
      expiresIn: "1h",
    });

    res.status(201).json({
      message: "Inscription réussie !",
      user: newUser,
      token: token,
    });

    // console.log("Inscription réussie !", newUser);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
    console.error("Erreur serveur", error);
  }
};

const Login = async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res.status(400).json({ message: "Veuillez remplir les champs !" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res
        .status(401)
        .json({ message: "Email ou mots de passe incorrect !" });
    }

    const validPass = await bcrypt.compare(password, user.password);

    if (!validPass) {
      return res
        .status(401)
        .json({ message: "Email ou mots de passe incorrect !" });
    }

    const token = jwt.sign({ userId: user._id }, process.env.SECRET_KEY, {
      expiresIn: "1h",
    });

    res.status(200).json({
      message: "Connexion réussie !",
      user: user,
      token: token,
    });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
    console.error("Erreur serveur", error);
  }
};

export { Registre, Login };

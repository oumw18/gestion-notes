import express from "express";
import connectDB from "./config/db.js";
import authRoute from "./routes/authRoute.js";
import noteRoute from "./routes/noteRoute.js";
import cors from "cors";
import morgan from "morgan";

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

const PORT = 4000;

app.use("/api/auth", authRoute);
app.use("/api/note", noteRoute);

app.listen(PORT, () => console.log(`Serveur en marché sur le port ${PORT}`));

connectDB();

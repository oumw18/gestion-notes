import express from "express";
import * as authController from "../controllers/authController.js";

const route = express.Router();

route.post("/inscription", authController.Registre);
route.post("/connexion", authController.Login);

export default route;

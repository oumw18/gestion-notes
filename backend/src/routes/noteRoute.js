import express from "express";
import * as noteController from "../controllers/noteController.js";
import { protectionRoute } from "../middlewares/token.js";

const route = express.Router();

route.post("/creation", protectionRoute, noteController.creationNote);
route.get("/", noteController.getAllNote);
route.get("/mes-notes", protectionRoute, noteController.getUserNotes);
route.patch("/modifier/:noteId", protectionRoute, noteController.modifierNote);
route.delete(
  "/suppression/:noteId",
  protectionRoute,
  noteController.suppressionNote
);

export default route;

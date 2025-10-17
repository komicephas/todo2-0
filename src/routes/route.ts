import express from "express";

import { getAlltach, getTachtById, postTache ,putTache , deleteTach } from "../controllers/controller.js";

const route = express.Router(); 

// Routes pour les tâches
route.get("/", getAlltach);
route.get("/:id", getTachtById);
route.post("/create", postTache);
route.put("/update/:id", putTache);
route.delete("/delete/:id", deleteTach);

export default route;

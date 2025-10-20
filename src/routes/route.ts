import express from "express";

import { getAlltach, getTachtById, postTache ,putTache , deleteTach , getAllUsers , getUserById ,postUser, putUser ,deleteUserById } from "../controllers/controller.js";

const route = express.Router(); 

// Routes pour les tâches
route.get("/", getAlltach);
route.get("/:id", getTachtById);
route.post("/create", postTache);
route.put("/update/:id", putTache);
route.delete("/delete/:id", deleteTach);
//route pour les users  
route.get("/users", getAllUsers);
route.get("/users/:id", getUserById);
route.post("/users/create", postUser);
route.put("/users/update/:id", putUser);
route.delete("/users/delete/:id", deleteUserById);


export default route;

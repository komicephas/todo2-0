import type { Request, Response } from "express";
import { getAlltache, getTacheById, createTache , updateTache , deleteTache , getAllUser, getUserparId, createUser,deleteUser } from "../models/model.js";
import type { taches, users } from "../models/model.js";



export const getAlltach = async (req: Request, res: Response) => {
    try {
        const result: taches[] = await getAlltache();
        res.status(200).json({ success: true, data: result });
    } catch (error) {
        console.error("Erreur lors de la récupération des tâches :", error);
        res.status(500).json({ error: "Erreur serveur" });
    }
};

export const getTachtById = async (req: Request, res: Response) => {
    try {
        const idParam = req.params.id;
        if (!idParam) {
            return res.status(400).json({ error: "Paramètre 'id' manquant" });
        }
        const id = parseInt(idParam, 10);
        if (isNaN(id)) {
            return res.status(400).json({ error: "L'id doit être un nombre entier valide" });
        }
        const result = await getTacheById(id);
        if (!result) {
            return res.status(404).json({ error: "Tâche non trouvée" });
        }
        res.status(200).json({ success: true, data: result });
    } catch (error) {
        console.error("Erreur lors de la récupération des tâches :", error);
        res.status(500).json({ error: "Erreur serveur" });
    }
};

export const postTache = async (req: Request, res: Response) => {
    try {
        const {  titre, dateFin, note, priorité, status, catégorie, userid } = req.body;
        if (!titre || !dateFin || !priorité || !status || !catégorie || !userid) {
            return res.status(400).json({ error: "Champs obligatoires manquants", errors: req.body });
        }
         
        const newTache = await createTache({
            titre: titre,
            dateFin: dateFin,
            note: note || [],
            priorite: priorité || 'autres',
            status: status || 'A_faire',
            categorie: catégorie || 'autres',
            userid : userid
            
        });
        res.status(201).json({ success: true, data: newTache });
    } catch (error) {
        console.error("Erreur lors de la création de la tâche :", error);
        res.status(500).json({ error: "Erreur serveur" });
    }
};
export const putTache = async (req: Request, res: Response) => {   
    try {
        const idParam = req.params.id;
        if (!idParam) {
            return res.status(400).json({ error: "Paramètre 'id' manquant" });
        }
        const id = parseInt(idParam, 10);
        if (isNaN(id)) {
            return res.status(400).json({ error: "L'id doit être un nombre entier valide" });
        }
        const { titre, dateFin, note, priorité, status, catégorie, userid } = req.body;
        if (!titre && !dateFin && !note && !priorité && !status && !catégorie && !userid) {
            return res.status(400).json({ error: "Au moins un champ doit être fourni pour la mise à jour" });
        }   
        const updatedTache = await updateTache(id, {
            ...(titre && { titre }),
            ...(dateFin && { dateFin }),
            ...(note && { note }),
            ...(priorité && { priorite: priorité }),
            ...(status && { status }),
            ...(catégorie && { categorie: catégorie }),
            ...(userid && { userid: userid })
        });
        if (!updatedTache) {
            return res.status(404).json({ error: "Tâche non trouvée" });
        }
        res.status(200).json({ success: true, data: updatedTache });
    } catch (error) {
        console.error("Erreur lors de la mise à jour de la tâche :", error);
        res.status(500).json({ error: "Erreur serveur" });
    }   
};
export const deleteTach = async (req: Request, res: Response) => {
    try {
        const idParam = req.params.id;
        if (!idParam) {
            return res.status(400).json({ error: "Paramètre 'id' manquant" });
        }
        const id = parseInt(idParam, 10);
        if (isNaN(id)) {
            return res.status(400).json({ error: "L'id doit être un nombre entier valide" });
        }

        const deletedTache = await deleteTache(id);
        if (!deletedTache) {
            return res.status(404).json({ error: "Tâche non trouvée" });
        }   
        res.status(200).json({ success: true, data: deletedTache });    
    } catch (error) {
        console.error("Erreur lors de la suppression de la tâche :", error);
        res.status(500).json({ error: "Erreur serveur" });
    }
};

export const getuser = async (req:Request , res:Response) =>{
   try{
    const result: users[] = await  getAllUser(); 
    res.status(200).json(result) ; 
   }
catch(error){
    console.error(error) ;
    res.status(500).json({error:"erreur serveur"} ) ;
}
}

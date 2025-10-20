import type { Request, Response } from "express";
import { getAlltache, getTacheById, createTache , updateTache , deleteTache , getAllUser, getUserparId, createUser,deleteUser,updateUser } from "../models/model.js";
import type { taches, users } from "../models/model.js";
 import { tacheSchema } from "../models/schema.js";
 import { userSchema } from "../models/schema.js";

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

    const validation = tacheSchema.safeParse(req.body);
    if (!validation.success) {  
        return res.status(400).json({ error: "Données invalides", details: validation.error });
    }

    try {
        const newTache = await createTache(validation.data);
        res.status(201).json({ success: true, data: newTache });
    } catch (error) {
        console.error("Erreur lors de la création de la tâche :", error);
        res.status(500).json({ error: "Erreur serveur" });
    } } ; 
    
    // try {
    //     const {  titre, dateFin, note, priorité, status, catégorie, userid } = req.body;
    //     if (!titre || !dateFin || !priorité || !status || !catégorie || !userid) {
    //         return res.status(400).json({ error: "Champs obligatoires manquants", errors: req.body });
    //     }
         
    //     const newTache = await createTache({
    //         titre: titre,
    //         dateFin: dateFin,
    //         note: note || [],
    //         priorite: priorité || 'autres',
    //         status: status || 'A_faire',
    //         categorie: catégorie || 'autres',
    //         userid : userid
            
    //     });
    //     res.status(201).json({ success: true, data: newTache });
    // } catch (error) {
    //     console.error("Erreur lors de la création de la tâche :", error);
    //     res.status(500).json({ error: "Erreur serveur" });
    // } }; 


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

export const getAllUsers = async (req: Request, res: Response) => {
    try {
        const result: users[] = await getAllUser();
        res.status(200).json({ success: true, data: result });
    } catch (error) {
        console.error("Erreur lors de la récupération des utilisateurs :", error);
        res.status(500).json({ error: "Erreur serveur" });
    }
};

export const getUserById = async (req: Request, res: Response) => {
    try {
        const idParam = req.params.id;
        if (!idParam) {
            return res.status(400).json({ error: "Paramètre 'id' manquant" });
        }
        const id = parseInt(idParam, 10);
        if (isNaN(id)) {
            return res.status(400).json({ error: "L'id doit être un nombre entier valide" });
        }
        const result = await getUserparId(id);
        if (!result) {
            return res.status(404).json({ error: "Utilisateur non trouvé" });
        }
        res.status(200).json({ success: true, data: result });
    } catch (error) {
        console.error("Erreur lors de la récupération de l'utilisateur :", error);
        res.status(500).json({ error: "Erreur serveur" });
    }
};

export const postUser = async (req: Request, res: Response) => {
    const validationé = userSchema.safeParse(req.body);
    if (!validationé.success) {
        return res.status(400).json({ error: "Données invalides", details: validationé.error });
    }
    try {
        const newUser = await createUser(validationé.data);
        res.status(201).json({ success: true, data: newUser });
    } catch (error) {
        console.error("Erreur lors de la création de l'utilisateur :", error);
        res.status(500).json({ error: "Erreur serveur" });
    }   
};

//     try {
//         const { noms, prenoms, email, password } = req.body;
//         if (!noms || !prenoms || !email || !password) {
//             return res.status(400).json({ error: "Champs obligatoires manquants" });
//         }
//         const newUser = await createUser({ noms, prenoms, email, password });
//         res.status(201).json({ success: true, data: newUser });
//     } catch (error) {
//         console.error("Erreur lors de la création de l'utilisateur :", error);
//         res.status(500).json({ error: "Erreur serveur" });
//     }
// };

export const putUser = async (req: Request, res: Response) => {
    try {
        const idParam = req.params.id;
        if (!idParam) {
            return res.status(400).json({ error: "Paramètre 'id' manquant" });
        }
        const id = parseInt(idParam, 10);
        if (isNaN(id)) {
            return res.status(400).json({ error: "L'id doit être un nombre entier valide" });
        }
        const { noms, prenoms, email, password } = req.body;
        if (!noms && !prenoms && !email && !password) {
            return res.status(400).json({ error: "Au moins un champ doit être fourni pour la mise à jour" });
        }
        const updatedUser = await updateUser(id, { noms, prenoms, email, password });
        if (!updatedUser) {
            return res.status(404).json({ error: "Utilisateur non trouvé" });
        }
        res.status(200).json({ success: true, data: updatedUser });
    } catch (error) {
        console.error("Erreur lors de la mise à jour de l'utilisateur :", error);
        res.status(500).json({ error: "Erreur serveur" });
    }
};

export const deleteUserById = async (req: Request, res: Response) => {
    try {
        const idParam = req.params.id;
        if (!idParam) {
            return res.status(400).json({ error: "Paramètre 'id' manquant" });
        }
        const id = parseInt(idParam, 10);
        if (isNaN(id)) {
            return res.status(400).json({ error: "L'id doit être un nombre entier valide" });
        }
        const deletedUser = await deleteUser(id);
        if (!deletedUser) {
            return res.status(404).json({ error: "Utilisateur non trouvé" });
        }
        res.status(200).json({ success: true, data: deletedUser });
    } catch (error) {
        console.error("Erreur lors de la suppression de l'utilisateur :", error);
        res.status(500).json({ error: "Erreur serveur" });
    }
};

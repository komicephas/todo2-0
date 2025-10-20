import {z} from "zod"; 

import type { taches, users } from "./model.js";

type nouveautache = taches ; 
type nouveuaxuser = users ; 



export const tacheSchema = z.object({
    id: z.number().optional(),
    titre: z.string().min(1, { message: "Le titre est obligatoire" }),
    dateCréation: z.date().optional(),
   dateFin: z.coerce.date().optional(),
    note: z.string().optional(),   
    priorite: z.enum(['haute', 'moyenne', 'basse', 'autres']).optional(),
    status: z.enum(['en_cours', 'A_faire', 'terminé']).optional(),
    categorie: z.enum(['travail', 'personnel', 'courses', 'voyage', 'examens', 'autres']).optional(),
    userid: z.number().optional(), 
})as z.ZodType<nouveautache>; 

export const userSchema = z.object({
    id: z.number().optional(),
    noms: z.string().min(1, { message: "Le nom est obligatoire" }),
    prenoms: z.string().min(1, { message: "Le prénom est obligatoire" }),
    email: z.string().email({ message: "Email invalide" }),
    password: z.string().min(6, { message: "Le mot de passe doit contenir au moins 6 caractères" }),
}) as z.ZodType<nouveuaxuser>;


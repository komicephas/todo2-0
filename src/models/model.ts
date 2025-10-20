import type { QueryResult } from "pg";
import  base_donne from "../config/base.js" ;
import { query } from "../config/base.js" ; 

export type taches= {
   id: number;
    titre: string;
    datecreation?: Date; // Générée automatiquement par la DB
    dateFin?: Date ;
    note?: string;
    priorite?: "basse" | "moyenne" | "haute" | "autres";
    status?: "en_cours" | "A_faire" | "terminé";
    categorie?: "travail" | "personnel" | "courses" | "voyage" | "examens" | "autres";
    userid?: number;
} ;

export type users = {
    id: number;
    noms: string;
    prenoms: string;
    email: string;
    password: string; 
}; 

//pour les taches 
export async function getAlltache() {
    const result :QueryResult<taches> = await query (`SELECT * FROM "Todo"`) ;
    return result.rows ; 
 
}

export async function getTacheById(id: number): Promise<taches | null> {
    const result = await base_donne.query('SELECT * FROM "Todo" WHERE id = $1', [id]);
    return result.rows[0] || null; 
}

export async function createTache(tache: Omit<taches, "id" | "dateCréation">) {
    const result = await base_donne.query(
        `INSERT INTO "Todo" (
            titre, dateFin, note, priorite, status, categorie, userId
        ) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
        [
            tache.titre, 
            tache.dateFin || null,
            tache.note || [],
            tache.priorite || 'autres',
            tache.status || 'A_faire',
            tache.categorie || 'autres',
            tache.userid
        ]
    
    );
    

    return result.rows[0];
}

export async function updateTache(id: number, tache: Partial<Omit<taches, "id" | "dateCréation">>) {
    const fields = [];
    const values = [];
    let index = 1; 
    for (const [key, value] of Object.entries(tache)) {
        fields.push(`${key} = $${index}`);
        values.push(value);
        index++;
    }
    values.push(id);

    const result = await base_donne.query(
        `UPDATE "Todo" SET ${fields.join(", ")} WHERE id = $${index} RETURNING *`,
        values
    );
    return result.rows[0];
}
export async function deleteTache(id: number) {
    const result = await base_donne.query('DELETE FROM "Todo" WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
}   

//pour les users


export async function getAllUser() {
    const result: QueryResult<users> = await query(`SELECT * FROM "User"`);
    return result.rows;
}

export async function getUserparId(id: number) {
    const result: QueryResult<users> = await base_donne.query(`SELECT * FROM "User" WHERE id = $1`, [id]);
    return result.rows[0] || null;
}

export async function createUser(user: Omit<users, "id">) {
    const result: QueryResult<users> = await query(
        `INSERT INTO "User"(noms, prenoms, email, password) VALUES ($1, $2, $3, $4) RETURNING *`,
        [
            user.noms,
            user.prenoms,
            user.email,
            user.password
        ]
    );
    return result.rows[0];
}

export async function updateUser(id: number, user: Partial<Omit<users, "id">>) {
    const fields = [];
    const values = [];
    let index = 1;
    for (const [key, value] of Object.entries(user)) {
        fields.push(`${key} = $${index}`);
        values.push(value);
        index++;
    }
    values.push(id);

    const result = await base_donne.query(
        `UPDATE "User" SET ${fields.join(", ")} WHERE id = $${index} RETURNING *`,
        values
    );
    return result.rows[0];
}

export async function deleteUser(id: number) {
    const result = await base_donne.query(`DELETE FROM "User" WHERE id = $1 RETURNING *`, [id]);
    return result.rows[0];
}
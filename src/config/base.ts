import {Pool} from "pg" ;  
import dotenv from "dotenv" ;
dotenv.config() ;


const base_donne = new Pool ({
    host: process.env.PG_HOST ,
    user: process.env.PG_USER , 
    password: process.env.PG_PASSWORD , 
    database: process.env.PG_DATABASE ,
    port : Number(process.env.PG_PORT)   || 5434 ,
    max :Number( process.env.PG_MAX_CONNECTION )
}) ; 


async function testPoolConnection() {
  try {

    const result = await base_donne.query("SELECT NOW() AS current_time");
    
    
    console.log(" Connexion réussie via le pool !");
    console.log("Heure actuelle DB :", result.rows[0].current_time);
  } catch (err) {
    console.error(" Erreur lors de la connexion via le pool :", err);
  } 
}


testPoolConnection();

 export const query  = async (text: string, params?: any[]) => {
    const start = Date.now();
    const result = await base_donne.query(text, params);
    const duration = Date.now() - start;
    return result;
 }
export default base_donne;
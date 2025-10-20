import Express from "express";
import cors from "cors";
import "dotenv/config";
import route from "./routes/route.js";

const app = Express();


app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
}));

app.use(Express.json());
app.use(Express.urlencoded({ extended: true }));
app.use('/taches', route);

const PORT = parseInt(process.env.PORT || '3000');

app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});
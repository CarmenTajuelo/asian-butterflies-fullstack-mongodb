import 'dotenv/config';
import express from 'express';
import connectDB from './database/db_connection.js';
import butterflyRoutes from './routes/butterflyRoutes.js';
import cors from 'cors';

export const app = express();

// Middleware - Permitir peticiones desde el frontend
app.use(cors({
  origin: "http://localhost:5173" // la URL de tu frontend
}));


app.use(express.json());

// 1) Conecta a Mongo ANTES de levantar el servidor
await connectDB();

// 2) Rutas
app.get('/', (_req, res) => res.send('API OK'));
app.use('/butterflies', butterflyRoutes); // <-- aquí montas el router

// 3) Listen
const PORT = process.env.PORT || 8000;
app.listen(PORT, () =>
  console.log(` Server on http://localhost:${PORT}/butterflies`)

);

/*import express from "express";
import butterflyRouter from "./routes/butterflyRoutes.js";
import db_connection from "./database/db_connection.js"
import ButterflyModel from "./models/ButterflyModel.js"
import cors from "cors";


export const app = express();
app.use(cors()); // permite cualquier origen


app.get("/", (req, res) => {
  res.send("Hello Api!");
});

app.use(express.json());
app.use("/butterflies", butterflyRouter);

try {
    await db_connection.authenticate()
    console.log('conected to database:cat::rocket:')
    await ButterflyModel.sync()
    console.log('models syncronised✔')
} catch (error) {
    console.log(`error: ${error}`)
}

export const server = app.listen(8000, () => {
  console.log("🚀server up in http://localhost:8000/butterflies");
});
*/

/*
import express from "express";
import butterflyRouter from "./routes/butterflyRoutes.js";
import connectDB from "./database/db_connection.js";
import cors from "cors";

export const app = express();
app.use(cors()); // permite cualquier origen

app.get("/", (req, res) => {
  res.send("Hello Api!");
});

app.use(express.json());
app.use("/butterflies", butterflyRouter);

// Conectar a MongoDB
try {
  await connectDB();
  console.log('Models synchronized ✅');
} catch (error) {
  console.log(`Error: ${error}`);
}

export const server = app.listen(8000, () => {
  console.log("🚀 Server up in http://localhost:8000/butterflies");
}); */
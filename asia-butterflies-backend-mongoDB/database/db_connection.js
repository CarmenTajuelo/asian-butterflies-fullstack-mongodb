// database/db_connection.js
import 'dotenv/config';
import mongoose from 'mongoose';

export default async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('Define MONGODB_URI en tu .env');
  try {
    await mongoose.connect(uri);
    console.log(' Conectado a MongoDB');
  } catch (err) {
    console.error(' Error conectando a MongoDB:', err.message);
    process.exit(1);
  }

}

/*import "dotenv/config";
import { Sequelize } from "sequelize";

const isTest = process.env.NODE_ENV === "test";

const db_connection = new Sequelize(
  isTest ? process.env.DB_NAME_TEST : process.env.DB_NAME, // cambia según entorno
  process.env.DB_USER, 
  process.env.DB_PASSWORD ?? "", 
  {
    host: process.env.DB_HOST || "localhost",
    dialect: process.env.DB_DIALECT || "mysql",
    define: { timestamps: false },
    logging: !isTest, // Desactiva logs en test
  }
);

export default db_connection;*/
/*
---

import "dotenv/config";
import mongoose from "mongoose";

const isTest = process.env.NODE_ENV === "test";

// URI de conexión a MongoDB Atlas
const getMongoURI = () => {
  const dbName = isTest ? process.env.DB_NAME_TEST : process.env.DB_NAME;
  const password = process.env.DB_PASSWORD;
  const username = process.env.DB_USER || "AsiaButterfly";
  const cluster = process.env.DB_CLUSTER || "asia-butterfly.p4kmety.mongodb.net";
  
  return `mongodb+srv://${username}:${password}@${cluster}/${dbName}?retryWrites=true&w=majority&appName=Asia-Butterfly`;
};

const connectDB = async () => {
  try {
    const uri = getMongoURI();
    
    await mongoose.connect(uri, {
      // Opciones de conexión
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    
    if (!isTest) {
      console.log('Connected to MongoDB Atlas :rocket:');
    }
    
    return mongoose.connection;
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};

// Manejo de eventos de conexión
mongoose.connection.on('connected', () => {
  if (!isTest) console.log('Mongoose connected to MongoDB');
});

mongoose.connection.on('error', (err) => {
  console.error('Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  if (!isTest) console.log('Mongoose disconnected');
});

// Cerrar conexión cuando la app se cierre
process.on('SIGINT', async () => {
  await mongoose.connection.close();
  console.log('MongoDB connection closed through app termination');
  process.exit(0);
});

export default connectDB; */

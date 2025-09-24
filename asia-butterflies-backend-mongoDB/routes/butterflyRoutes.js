/*
import express from "express";
import { handleValidation } from "../middlewares/handleValidation.js";
import { idParamValidator, createButterflyValidator, updateButterflyValidator } from "../middlewares/butterflyValidators.js";
import { getAllButterflies, getOneButterfly, updateButterfly, createButterfly, deleteButterfly } from "../controllers/butterflyController.js";

const butterflyRouter = express.Router();


butterflyRouter.get("/", getAllButterflies);
//Obtener una por id (valida :id primero)
butterflyRouter.get("/:id", idParamValidator, handleValidation, getOneButterfly);
// Crear (valida body primero)
butterflyRouter.post("/", createButterflyValidator, handleValidation, createButterfly);
// Borrar (valida :id primero)
butterflyRouter.delete("/:id", idParamValidator, handleValidation, deleteButterfly);
// Actualizar (valida :id y body primero)
butterflyRouter.put("/:id", updateButterflyValidator, handleValidation, updateButterfly);

*/

import express from "express";
import { handleValidation } from "../middlewares/handleValidation.js";
import {
    idParamValidator,
    createButterflyValidator,
    updateButterflyValidator
} from "../middlewares/butterflyValidators.js";
import {
    getAllButterflies,
    getOneButterfly,
    updateButterfly,
    createButterfly,
    deleteButterfly
} from "../controllers/ButterflyController.js";

const butterflyRouter = express.Router();

// Middleware para convertir req.params.id a número si _id es Number
/*const convertIdParamToNumber = (req, res, next) => {
    if (req.params.id) {
        req.params.id = parseInt(req.params.id, 10);
    }
    next();
};*/

butterflyRouter.get("/", getAllButterflies);

// Obtener una por id (valida :id primero y convierte a Number)
butterflyRouter.get(
    "/:id",
    idParamValidator,
    handleValidation,
    //convertIdParamToNumber,
    getOneButterfly
);

// Crear (valida body primero)
butterflyRouter.post(
    "/",
    createButterflyValidator,
    handleValidation,
    createButterfly
);

// Borrar (valida :id primero y convierte a Number)
butterflyRouter.delete(
    "/:id",
    idParamValidator,
    handleValidation,
    //convertIdParamToNumber,
    deleteButterfly
);

// Actualizar (valida :id y body primero y convierte a Number)
butterflyRouter.put(
    "/:id",
    updateButterflyValidator,
    handleValidation,
    //convertIdParamToNumber,
    updateButterfly
);

export default butterflyRouter;


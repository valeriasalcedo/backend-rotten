import { Router } from "express";
import { ComentaryController } from "../controllers/comentaryController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
export const comentaryRouter = Router();

comentaryRouter.post('/postComentary', authMiddleware, ComentaryController.createComentary);
comentaryRouter.get('/getComentaries/:slug', authMiddleware, ComentaryController.getComentaries);
comentaryRouter.get('/:id', ComentaryController.getComentaryById);
comentaryRouter.patch('/updateComentary/:id', authMiddleware, ComentaryController.updateComentary);
comentaryRouter.delete('/deleteComentary/:id', authMiddleware, ComentaryController.deleteComentary);
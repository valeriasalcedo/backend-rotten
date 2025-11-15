import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import cookieParser from 'cookie-parser';
import { fileURLToPath } from 'url';
import { userRouter, comentaryRouter, filmRouter } from '../src/routers/dispatcher.js';
import { authMiddleware } from '../src/middlewares/authMiddleware.js';
import cors from 'cors';
import fs from 'fs';

const corsConfig = JSON.parse(fs.readFileSync(new URL('../config/cors-config.json', import.meta.url), 'utf-8'));

console.log(corsConfig);

// Obtener __dirname en módulos ES
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
    path: path.join(__dirname, '../env/.env')
});

const PORT = process.env.PORT || 3000;
console.log(PORT);

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors(corsConfig));

app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Hello World'
    });
});

app.get('/test', authMiddleware, (req, res) => {
    try {
        const user = req.user;
        res.status(200).json({
            message: 'Hello Test',
            user
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

app.use('/user', userRouter)
app.use('/comentary', comentaryRouter)
app.use('/film', filmRouter)


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

import mongoose from "mongoose";
import { connectionToMongo } from "./ConnectionToMongo.js";

const ComentarySchema = new mongoose.Schema({
    comentario: {
        type: String,
        required: true
    },
    rating: {
        type: Number,
        required: true 
    },
    id_user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    id_film: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Film'
    }
    },
    {
        timestamps: true
    })

export const Comentary = connectionToMongo.model('Comentary', ComentarySchema);
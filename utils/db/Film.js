import mongoose from "mongoose";
import { connectionToMongo } from "./ConnectionToMongo.js";

const FilmSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    releaseDate: {
        type: String,
        required: true
    },
    score: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    idFromAPI: {
        type: String,
        required: true
    },
    genres: {
        type: Array,
        required: true
    },
    type: {
        type: String,
        required: true
    }
})

export const Film = connectionToMongo.model('Film', FilmSchema);
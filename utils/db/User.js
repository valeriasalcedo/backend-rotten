import mongoose from 'mongoose';
import { connectionToMongo } from './ConnectionToMongo.js';
// const connection = mongoose.createConnection('mongodb://127.0.0.1:27017/test');

const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        // unique: true
    },
    securityData : {
        question: {
            type: String
        },
        answer: {
            type: String
        }   
    },
    watchlist: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Film'
    }]
})

export const User = connectionToMongo.model('User', UserSchema);
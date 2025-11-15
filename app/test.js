import mongoose from "mongoose";
import { User } from "../utils/db/User.js";
import { UserModel } from "../models/userModel.js";

const run = async () => {
    try {
        const user = new User({
            username: 'test3',
            password: 'test3',
            email: 'test3@gmail.com'
            });
            await user.save();
            console.log('User created:', user);
    } catch (error) {
        console.log(error);
    }
}

const boolean = await UserModel.verifyUser({ username: 'IDiarj' });
console.log(boolean)

// run();
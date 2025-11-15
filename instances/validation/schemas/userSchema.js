import z from 'zod';


export const userSchema = z.object({
    username: z.string({
        message: 'Username must be a string',
        required_error: 'Username is required',
    }).min(3,{
        message: 'El usuario debe tener al menos 3 caracteres.'
    }).max(30, {
        message: 'El usuario no puede tener mas de 3 caracteres.'
    }
    ),
    password: z.string({
        message: 'Password must be a string',
        required_error: 'Password is required',
    }).min(6,{
        message: 'La contrasena debe tener al menos 6 caracteres.'
    }).max(30,{
        message: 'La contrasena no puede tener mas de 30 caracteres.'
    }),
    email: z.string({
        message: 'Email must be a string',
        required_error: 'Email is required',
    }).email({
        message: 'Email must be a valid email',
    }),
})
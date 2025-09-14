import {z } from 'zod';

export const  CreateUserSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(5,"Password must be at least 5 characters"),
    name: z.string().min(2,"Name must be at least 2 characters").max(15),

});

export const signinSchema= z.object({
    email: z.string().email("Invalid email address"),
        password: z.string().min(5,"Password must be at least 5 characters"),

})

export const CreateRoomSchema = z.object({
    name:z.string().min(3).max(15)
})

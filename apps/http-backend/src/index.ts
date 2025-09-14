import express from "express";
import { middleware } from "./middleware";
import { JWT_SECRET } from "@repo/backend-common/config";
import {CreateUserSchema,signinSchema,CreateRoomSchema} from '@repo/common/types'
import bcrypt, { hash } from 'bcryptjs'
import jwt from 'jsonwebtoken'

const app = express();
app.use(express.json());

import {prismaClient} from '@repo/db/client'

app.post("/signup",async(req,res)=>{
     const parsedData = CreateUserSchema.safeParse(req.body);
     
     if(!parsedData.success){
        console.log(parsedData.error);
        res.json({
            message: "Incorrect inputs"
        })
        return;
     }
    //  hash the password
      const hashPassword = await bcrypt.hash(parsedData.data.password,10);
     try {
        const user = await prismaClient.user.create({
            data:{
                email: parsedData.data?.email,
                password: hashPassword,
                name: parsedData.data.name

            }
        })
        res.json({
            userId: user.id
        })
     } catch (error) {
        res.status(411).json({
            message: "User already exists with this email"
        })
     }

})

app.post("/signin", async (req, res) => {
  try {
    const parsedData = signinSchema.safeParse(req.body);
    if (!parsedData.success) {
      res.status(400).json({ message: "Incorrect Inputs" });
      return;
    }

    const user = await prismaClient.user.findFirst({
      where: { email: parsedData.data.email },
    });

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isPasswordMatched = await bcrypt.compare(
      parsedData.data.password,
      user.password
    );

    if (!isPasswordMatched) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign({ userId: user.id }, JWT_SECRET);
    res.json({ token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error while signing in" });
  }
});





app.post("/room",middleware,async(req,res)=>{
    
    const parsedData = CreateRoomSchema.safeParse(req.body);

    if(!parsedData.success){
        res.json({
            message: 'Incorrect Inputs'
        })
        return;
    }

    const userId = (req as any).userId;

    try {
        const room = await prismaClient.room.create({
            data: {
                slug: parsedData.data.name,
                adminId: userId
            }
        })
        res.json({
            roomId: room.id
        })
    } catch (error) {
        res.status(411).json({
            message: "Room already exists with this name"
        })
    }
})
app.listen(3002,()=>{
    console.log("Server is running on 3002 PORT");
})
import express from "express";
import {prisma } from '@repo/db';
import { z } from "zod";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
import middleware from "./middleware";
const app = express();
app.use(express.json());

const SignupInput = z.object({
    email: z.string().email(),
    password: z.string().min(6),
    name:z.string()
});

app.get('/',(req,res)=>{
    return res.send("started")
})
app.post('/api/vi/signup', async (req, res) => {
    const body = req.body;
    const result = SignupInput.safeParse(body);

    if (!result.success) {
        return res.status(400).send({
            message: "Inputs are wrong",
            error: result.error.errors
        });
    }

    const { email, password,name } = result.data;

    const userExists = await prisma.user.findFirst({
        where: { email }
    });

    if (userExists) {
        return res.status(409).send({
            message: "User already registered"
        });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        await prisma.user.create({
            data: {
                email:email,
                password: hashedPassword,
                name:name,
                avatar:"fhadf"
            }
        });
        return res.status(201).send({
            message: "User created successfully"
        });
    } catch (err: any) {
        return res.status(500).send({
            error: err.message
        });
    }
});

const signinInput=z.object({
    email:z.string().email(),
    password:z.string()
})
app.post('/api/vi/signin',async(req,res)=>{
    const body=req.body
    const result= signinInput.safeParse(body)
    if(!result.success){
         return res.status(400).send({
            message: "Inputs are wrong",
            error: result.error.errors
        });
    } 

    //validate user 
    const {email,password}=result.data;
    const user= await prisma.user.findFirst({
        where:{
            email:email
        }

    })
    if(!user){
        return res.send({
            message:"user does not exists "
        })
    }
   
    const isValid=await bcrypt.compare(password,user.password);
    if(!isValid){
        return res.status(401).send({
            message:"invalid email or password"
        })
    }
const token = jwt.sign(
  { userId: user.id, email: user.email }, // payload
  'your-secret-key', // secret
  { expiresIn: '1h' } // options
);
        return res.json({
            message:"sigin in succcessful",token
        })
})
app.post("/api/vi/room", middleware,async (req,res)=>{      
        const token=req.header('Authorization')|| "";
        const roomId='room-'+Date.now();
        res.json({wsUrl:`ws://localhost:8080?token=${token}&roomId=${roomId}`});
})

app.listen(3540, () => {
    console.log("https server started");
});
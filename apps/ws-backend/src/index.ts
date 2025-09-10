import express from "express";
import {prisma} from '@repo/db'
const app = express();

app.get('/',async (req,res)=>{
    const user= await prisma.user.create({
        data:{
            name:"nitin",
            password:"password",
            email:"nitinwalia@gmail.com"
        }
    })
    res.send('hello world and the nitin data created successfully')
})


app.listen(4000,()=>{
    console.log("https server started ws");
})
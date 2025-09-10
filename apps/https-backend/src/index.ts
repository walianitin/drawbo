import express from "express";


import { z } from "zod";


const app = express();

app.use(express.json());

const signup = z.object({
    name: z.string(),
    Email: z.string().email(),
    Password: z.string().min(6)
});
const sigin=z.object({
    Email:z.string(),
    Passaword:z.string()
})

app.post('/signup',(req,res)=>{
    const body = req.body;
    const result = signup.safeParse(body);
    if (!result.success) {
        return res.status(400).json({
            message: "Input is invalid",
            errors: result.error.errors
        });
    }
    // Continue with signup logic here
    //db connection and return 

    res.json({ message: "Signup successful" })

});
app.post("/signin",(req,res)=>{
        const body=req.body;
        const result=body.safeParse(sigin)
        if(!result.success) {
            return res.json({
                message:" wrong input param",
                statusbar:404,
                error:result.error.errors
        })}

        //check whether the input match the db 
        //if yes generate a token and store in local 
        

})

app.listen(3540,()=>{
    console.log("https server started");
})
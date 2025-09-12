import { NextFunction, Response, Request } from "express";
import jwt from "jsonwebtoken"

export default function middleware(req: Request, res: Response, next: NextFunction) {
    const token = req.header("authorization") || "";
    if (token.length === 0) {
        return res.status(401).send("Please login first");
    }
        try{
            const decoded =jwt.verify(token,'your-secret-key');
            //@ts-ignore
            req.userId=decoded.userId
            next();
        }
        catch(err){
            return res.status(401).send("invalid or expired token");
        }

}
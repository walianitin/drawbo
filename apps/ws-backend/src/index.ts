
import jwt, { JwtPayload } from 'jsonwebtoken';
import WebSocket, { WebSocketServer } from 'ws';


const wss = new WebSocketServer({ port:8080 });
wss.on('connection',(ws,req)=>{
    const url =req.url;
    if(!url )return 

    const queryparams=new URLSearchParams(url?.split('?')[1]);
    const token=queryparams.get('token')
    const decoded= jwt.verify(token || "",'your-secret-key');
    if(!decoded || !(decoded as JwtPayload).userId) return ws.close();

    ws.on('message',(data)=>{
        ws.send( 'reached ')
    })

})
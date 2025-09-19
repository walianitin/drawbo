import jwt, { JwtPayload } from 'jsonwebtoken';
import { WebSocketServer, WebSocket } from 'ws';

const roomstate: Record<string, Set<WebSocket>> = {};
const wss = new WebSocketServer({ port: 8080 });

wss.on('connection', (ws, req) => {
    const url = req.url;
    if (!url) return ws.close();

    const queryparams = new URLSearchParams(url.split('?')[1]);
    const token = queryparams.get('token');
    const roomId = queryparams.get('roomId');

    if (!token || !roomId) return ws.close();

    let decoded;
    try {
        decoded = jwt.verify(token, 'your-secret-key');
    } catch (err) {
        return ws.close();
    }
    if (!decoded || !(decoded as JwtPayload).userId) return ws.close();

    // Add ws to the room
    if (!roomstate[roomId]) roomstate[roomId] = new Set();
    roomstate[roomId].add(ws);

    ws.on('message', function message(data, isBinary) {
        if(roomstate[roomId]){
            for (const client of roomstate[roomId]) {
                if(client){
                    if (client.readyState === WebSocket.OPEN && client !== ws) {
                        client.send(data, { binary: isBinary });
                    }
                }
            }
        }
    });

    ws.on('close', () => {
        if(roomstate[roomId]){
        roomstate[roomId].delete(ws);
        if (roomstate[roomId].size === 0) delete roomstate[roomId];
        }
    });
});
import { WebSocketServer } from 'ws';
const port = Number(process.env.PORT || 2567);
const wss = new WebSocketServer({ port });
const rooms = new Map();
function room(id){ if(!rooms.has(id)) rooms.set(id,{players:new Map(),state:null}); return rooms.get(id); }
wss.on('connection',(ws)=>{
  let joined=null;
  ws.on('message',(raw)=>{
    let m; try{m=JSON.parse(raw)}catch{return}
    if(m.type==='hello' || m.type==='join' || m.type==='create'){
      const id=(m.room||Math.random().toString(36).slice(2,8)).toUpperCase();
      joined={id,room:room(id)}; joined.room.players.set(ws,m.name||'Player');
      ws.send(JSON.stringify({type:'lobby',room:id,players:[...joined.room.players.values()]}));
      return;
    }
    if(!joined) return;
    if(m.type==='input' || m.type==='state' || m.type==='ready'){
      const msg=JSON.stringify({...m,from:joined.room.players.get(ws)});
      for(const peer of joined.room.players.keys()) if(peer!==ws && peer.readyState===1) peer.send(msg);
    }
  });
  ws.on('close',()=>{ if(joined) joined.room.players.delete(ws); });
});
console.log(`Chicken League server listening on ${port}`);

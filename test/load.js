// 50 sockets: did every client get each ball, and how far apart?
const url=(process.argv[2]||'http://localhost:3000').replace(/^http/,'ws');
const {latestSeq}=(await(await fetch(url.replace(/^ws/,'http')+'/api/matches')).json()).matches[0], got=new Map();
for(let i=0;i<50;i++)new WebSocket(`${url}/ws?matchId=demo&since=${latestSeq}`).onmessage=e=>{const m=JSON.parse(e.data);
 if(m.type==='ball')got.set(m.seq,[...(got.get(m.seq)||[]),Date.now()])};
setTimeout(()=>{const rows=[...got.values()].slice(1,-1);
 console.log('balls',rows.length,'complete',rows.filter(t=>t.length===50).length,'max spread ms',Math.max(...rows.map(t=>t.at(-1)-t[0])));process.exit()},20000);

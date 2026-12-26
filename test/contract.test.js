import test from 'node:test';import assert from 'node:assert';
const B=process.env.BASE_URL;
const call=(path,body,token)=>fetch(B+'/api/'+path,body&&{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+token},body:JSON.stringify(body)});
test('contract',{skip:!B},async()=>{
 assert.deepEqual(await(await call('health')).json(),{status:'ok'});
 const {token}=await(await call('auth/signup',{email:`t${Date.now()}@x.test`,password:'secret1',name:'T'})).json();assert.ok(token);
 assert.ok(Array.isArray((await(await call('matches/demo/balls?since=0')).json()).balls));
 assert.equal((await call('matches/demo/simulate',{},token)).status,403);
 assert.equal((await call('matches/demo/chat',{text:'idiot'},token)).status,422);
 assert.equal(typeof(await(await call('matches/demo/ask',{question:'who is the top scorer?'},token)).json()).answer,'string');
});

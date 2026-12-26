const TEAMS=[['Chennai Comets',['Arun','Bala','Charan','Dev','Eshan','Farid','Girish','Hari','Imran','Jay','Kiran']],
['Mumbai Mariners',['Lalit','Manav','Nikhil','Om','Pranav','Qasim','Rohan','Sameer','Tarun','Uday','Vivek']]];
export const bucket=r=>r<=5?'0-5':r<=10?'6-10':'11+';
export const BUCKETS=['0-5','6-10','11+'];
export const points=(pick,runs)=>{const d=Math.abs(BUCKETS.indexOf(pick)-BUCKETS.indexOf(bucket(runs)));return d===0?10:d===1?3:0};
export const randomOutcome=()=>{const r=Math.random()*100;return r<32?0:r<62?1:r<72?2:r<73?3:r<84?4:r<89?6:r<94?'W':r<98?'wd':'nb'};
export const nextSlot=p=>!p?{game:1,innings:1,over:1}:!p.inningsOver?{game:p.game,innings:p.innings,over:Math.floor(p.legal/6)+1}
 :p.innings===1?{game:p.game,innings:2,over:1}:{game:p.game+1,innings:1,over:1};
export function step(p,o){
 const s=nextSlot(p), fresh=!p||p.inningsOver;
 const st=fresh?{runs:0,wickets:0,legal:0,overRuns:0,striker:0,non:1,next:2,target:p&&p.innings===1?p.runs+1:null}:{...p};
 if(st.legal%6===0&&st.newOver){st.overRuns=0}
 const [team,bat]=TEAMS[(s.innings-1)%2], field=TEAMS[s.innings%2][1];
 const extra=o==='wd'||o==='nb', total=extra?1:o==='W'?0:o, batRuns=extra?0:total;
 const b={game:s.game,innings:s.innings,over:s.over,ball:st.legal%6+1,team,batter:bat[st.striker],bowler:field[10-((s.over-1)%5)],
  outcome:String(o),runsScored:total,batRuns,wicket:o==='W',legalBall:!extra};
 st.runs+=total;st.overRuns+=total;if(!extra)st.legal++;
 if(o==='W'){st.wickets++;st.striker=st.next++}else if(batRuns%2)[st.striker,st.non]=[st.non,st.striker];
 const overDone=!extra&&st.legal%6===0;
 if(overDone)[st.striker,st.non]=[st.non,st.striker];
 const inningsOver=st.wickets>=10||st.legal>=120||(st.target!==null&&st.runs>=st.target);
 Object.assign(st,{game:s.game,innings:s.innings,newOver:overDone,inningsOver});
 return {...b,overDone:overDone||inningsOver,overRuns:st.overRuns,state:st,
  score:{runs:st.runs,wickets:st.wickets,overs:`${Math.floor(st.legal/6)}.${st.legal%6}`,
   runRate:st.legal?+(st.runs*6/st.legal).toFixed(2):0,target:st.target}};
}
const tally=(balls,key,val)=>Object.entries(balls.reduce((m,b)=>(m[b[key]]=(m[b[key]]||0)+val(b),m),{})).sort((a,b)=>b[1]-a[1]);
export const INTENTS=['top_scorer','top_wickets','score','run_rate','fours','sixes','player_runs','unknown'];
export function guessIntent(q){q=q.toLowerCase();
 if(/will|predict|who.*win|yesterday|last (match|game)/.test(q))return'unknown';
 if(/top.?scor|most runs|highest scor/.test(q))return'top_scorer';
 if(/most wickets|top.*bowl|best bowl/.test(q))return'top_wickets';
 if(/run.?rate/.test(q))return'run_rate';
 if(/how many (fours|4s)/.test(q))return'fours';
 if(/how many (sixes|6s)/.test(q))return'sixes';
 if(/score/.test(q))return'score';
 return'unknown'}
// Every number in an answer is computed here; the LLM never writes one.
export function answer(intent,q,all){
 const no="I can't answer that from this match's ball data.";
 const last=all.at(-1);if(!last)return'No balls have been bowled yet.';
 const bs=all.filter(b=>b.game===last.game&&b.innings===last.innings), s=last.score;
 const named=TEAMS.flatMap(t=>t[1]).find(n=>new RegExp(`\\b${n}\\b`,'i').test(q));
 if(named&&/runs|score/i.test(q)&&!/will|predict/i.test(q)){
  const f=all.filter(b=>b.game===last.game&&b.batter===named);
  return f.length?`${named} has ${f.reduce((a,b)=>a+b.batRuns,0)} runs.`:`${named} has not batted in this match.`}
 if(intent==='top_scorer'){const [n,r]=tally(all.filter(b=>b.game===last.game),'batter',b=>b.batRuns)[0];return`${n} is the top scorer with ${r} runs.`}
 if(intent==='top_wickets'){const [n,w]=tally(all.filter(b=>b.game===last.game),'bowler',b=>+b.wicket)[0];return w?`${n} has the most wickets: ${w}.`:'No wickets have fallen yet.'}
 if(intent==='score')return`${last.team} are ${s.runs}/${s.wickets} after ${s.overs} overs.`;
 if(intent==='run_rate')return`The run rate is ${s.runRate}.`;
 if(intent==='fours'||intent==='sixes'){const v=intent==='fours'?4:6;return`${bs.filter(b=>b.batRuns===v).length} ${intent} in this innings.`}
 return no;
}
export const template=b=>`${b.bowler} to ${b.batter}: `+(b.wicket?'OUT! A big wicket.':b.outcome==='wd'?'wide.':b.outcome==='nb'?'no-ball.':
 b.batRuns===6?'SIX! Into the stands.':b.batRuns===4?'FOUR! Races to the rope.':b.batRuns?`${b.batRuns} taken.`:'no run.');
export function highlights(rows){
 const best=(key,val)=>tally(rows,key,val)[0], [bat,r]=best('batter',b=>b.batRuns), [bowl,w]=best('bowler',b=>+b.wicket), s=rows.at(-1).score;
 return[`${rows.at(-1).team} scored ${s.runs}/${s.wickets} in ${s.overs} overs.`,`${bat} top scored with ${r}.`,w?`${bowl} took ${w} wicket(s).`:'No wickets fell.'];
}

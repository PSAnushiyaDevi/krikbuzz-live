import test from 'node:test';import assert from 'node:assert';
import {step,points,answer} from '../logic.js';
test('scoring',()=>{assert.equal(points('0-5',5),10);assert.equal(points('6-10',11),3);assert.equal(points('0-5',11),0)});
test('extras are not legal balls',()=>{const b=step(undefined,'wd');assert.equal(b.score.overs,'0.0');assert.equal(b.score.runs,1)});
test('over completes and runs reset',()=>{let b;for(let i=0;i<6;i++)b=step(b?.state,1);assert.equal(b.overDone,true);assert.equal(b.overRuns,6);assert.equal(step(b.state,4).overRuns,4)});
test('refuses unanswerable',()=>assert.match(answer('unknown','who will win?',[step(undefined,4)]),/can't/));

import {test} from 'node:test';
import assert from 'node:assert/strict';
import {app, oscillatorEnergy, rk4} from './app.mjs';

test(app.title, () => app.check());
test('invalid step and duration fail without allocating a trace', () => {
  const data={a:1,b:0,c:1,force:0,frequency:0,x0:1,v0:0,duration:6};
  assert.throws(()=>rk4(data,0),RangeError);
  assert.throws(()=>rk4(data,1e-8),RangeError);
  assert.deepEqual(rk4({...data,duration:0}),[[0,1,0]]);
});
test('energy is conserved without forcing or damping and decays with damping', () => {
  const data={a:1,b:0,c:1,force:0,frequency:0,x0:1,v0:0,duration:6};
  assert.ok(oscillatorEnergy(1,1,rk4(data)).every(([,k,p])=>Math.abs(k+p-0.5)<1e-8));
  const damped=oscillatorEnergy(1,1,rk4({...data,b:0.5}));
  assert.ok(damped.at(-1)[1]+damped.at(-1)[2]<0.1);
});

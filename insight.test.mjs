import {test} from 'node:test';
import assert from 'node:assert/strict';
import {inspect} from './app.mjs';

test('Frequency response · steady amplitude',()=>{
  assert.equal(inspect(1,1,4,8)[0][2],2);
  assert.match(inspect(1,0,4,1)[20][1],/unbounded/);
  assert.equal(inspect(1,0,4,0)[20][2],0);
});

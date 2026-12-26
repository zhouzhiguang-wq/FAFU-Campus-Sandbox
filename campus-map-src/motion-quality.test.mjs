import test from 'node:test';
import assert from 'node:assert/strict';
import {createMotionQuality} from './motion-quality.mjs';

test('desktop motion, stationary redraw and small screens', () => {
  const sample = createMotionQuality();
  assert.equal(sample(0, false, true, 1920, 1080, 1).ratio, 1);
  assert.ok(sample(16, true, true, 1920, 1080, 1).ratio < .84);
  assert.equal(sample(520, false, true, 1920, 1080, 1).ratio, 1);
  assert.equal(sample(600, true, false, 390, 800, 2).ratio, 1);
  assert.equal(sample(1200, false, false, 390, 800, 1.5).ratio, 1.5);
});

test('sustained slow frames lower resolution and sustained fast frames recover', () => {
  const sample = createMotionQuality();
  const frame = t => sample(t, true, true, 2560, 1440, 1.5);
  for (let i = 0; i < 5; i++) assert.equal(frame(i * 50).pressure, 0);
  assert.equal(frame(250).pressure, 1);
  for (let t = 300; t <= 800; t += 50) assert.equal(frame(t).pressure, 1);
  assert.equal(frame(850).pressure, 2);
  assert.ok(frame(900).ratio ** 2 * 2560 * 1440 <= 576001);
  for (let t = 916; t <= 2300; t += 16) frame(t);
  assert.equal(frame(2316).pressure, 0);
});

test('background gaps and inactive redraws do not trigger pressure', () => {
  const sample = createMotionQuality();
  for (let i = 0; i < 10; i++) {
    assert.equal(sample(i * 1000, true, false, 720, 1280, 1).pressure, 0);
    assert.equal(sample(i * 1000 + 50, false, false, 720, 1280, 1).pressure, 0);
  }
});

test('pixel budgets hold across orientation changes and 4K displays', () => {
  const sample = createMotionQuality();
  for (const [w,h] of [[3840,2160],[1080,1920],[1920,1080],[1,1]]) {
    for (const desktop of [true,false]) {
      for (const moving of [true,false]) {
        const {ratio} = sample(0,moving,desktop,w,h,1.5);
        const pixels = desktop ? (moving ? 1440000 : 3200000) : (moving ? 960000 : 1800000);
        assert.ok(ratio > 0 && ratio <= 1.5 && w*h*ratio**2 <= pixels+1);
      }
    }
  }
});

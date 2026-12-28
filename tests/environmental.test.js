import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import {
  calculateTreesEquivalent,
  calculateLandfillDiverted,
  estimateVehicleByWeight,
} from '../src/utils/environmental.js';

describe('calculateTreesEquivalent', () => {
  it('converts CO2 saved into annual tree equivalents', () => {
    assert.equal(calculateTreesEquivalent(21), 1);
    assert.equal(calculateTreesEquivalent(42), 2);
    assert.equal(calculateTreesEquivalent(10.5), 0.5);
  });

  it('returns 0 for non-positive or invalid inputs', () => {
    assert.equal(calculateTreesEquivalent(0), 0);
    assert.equal(calculateTreesEquivalent(-15), 0);
    assert.equal(calculateTreesEquivalent(NaN), 0);
    assert.equal(calculateTreesEquivalent('21'), 0);
  });
});

describe('calculateLandfillDiverted', () => {
  it('sums positive numeric weights rounded to 2 decimal places', () => {
    const items = [
      { weightKg: 1.25 },
      { weightKg: 2.3 },
      { weightKg: -5 },
      { weightKg: null },
    ];
    assert.equal(calculateLandfillDiverted(items), 3.55);
  });

  it('returns 0 for empty or invalid arrays', () => {
    assert.equal(calculateLandfillDiverted([]), 0);
    assert.equal(calculateLandfillDiverted(null), 0);
    assert.equal(calculateLandfillDiverted(undefined), 0);
  });
});

describe('estimateVehicleByWeight', () => {
  it('recommends cycle up to and including 15 kg', () => {
    assert.equal(estimateVehicleByWeight(0).vehicleType, 'cycle');
    assert.equal(estimateVehicleByWeight(15).vehicleType, 'cycle');
    assert.equal(estimateVehicleByWeight(-5).vehicleType, 'cycle');
  });

  it('recommends e-loader above 15 kg up to and including 80 kg', () => {
    assert.equal(estimateVehicleByWeight(15.1).vehicleType, 'eloader');
    assert.equal(estimateVehicleByWeight(80).vehicleType, 'eloader');
  });

  it('recommends truck above 80 kg', () => {
    const rec = estimateVehicleByWeight(120);
    assert.equal(rec.vehicleType, 'truck');
    assert.equal(rec.label, 'Mini Truck / Tempo');
  });
});

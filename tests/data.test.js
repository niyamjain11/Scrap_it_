import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import {
  SCRAP_CATEGORIES,
  INITIAL_PICKUP_REQUESTS,
  INITIAL_RECYCLER_LOTS,
  MOCK_USERS,
} from '../src/types/data.js';

describe('SCRAP_CATEGORIES seed data', () => {
  it('defines non-empty categories with required metadata', () => {
    assert.ok(Array.isArray(SCRAP_CATEGORIES));
    assert.ok(SCRAP_CATEGORIES.length >= 3);

    const categoryIds = new Set();
    for (const category of SCRAP_CATEGORIES) {
      assert.ok(category.id && typeof category.id === 'string');
      assert.ok(!categoryIds.has(category.id), `Duplicate category id: ${category.id}`);
      categoryIds.add(category.id);

      assert.ok(category.name && typeof category.name === 'string');
      assert.ok(category.badge && typeof category.badge === 'string');
      assert.ok(category.color && typeof category.color === 'string');
      assert.ok(Array.isArray(category.items) && category.items.length > 0);
    }
  });

  it('contains uniquely identified items with positive rates and valid units', () => {
    const validUnits = new Set(['kg', 'unit']);
    const itemIds = new Set();

    for (const category of SCRAP_CATEGORIES) {
      for (const item of category.items) {
        assert.ok(item.id && typeof item.id === 'string');
        assert.ok(!itemIds.has(item.id), `Duplicate item id: ${item.id}`);
        itemIds.add(item.id);

        assert.ok(item.name && typeof item.name === 'string');
        assert.ok(validUnits.has(item.unit), `Unexpected unit "${item.unit}" on ${item.id}`);
        assert.equal(typeof item.rate, 'number');
        assert.ok(Number.isFinite(item.rate) && item.rate > 0, `Invalid rate on ${item.id}`);
      }
    }
  });
});

describe('initial collections and MOCK_USERS', () => {
  it('initializes pickup requests and recycler lots as empty arrays', () => {
    assert.deepEqual(INITIAL_PICKUP_REQUESTS, []);
    assert.deepEqual(INITIAL_RECYCLER_LOTS, []);
  });

  it('defines profiles for citizen, kabadiwala, and recycler roles', () => {
    for (const role of ['citizen', 'kabadiwala', 'recycler']) {
      assert.ok(MOCK_USERS[role], `Missing MOCK_USERS.${role}`);
      assert.equal(MOCK_USERS[role].role, role);
      assert.ok(MOCK_USERS[role].id && typeof MOCK_USERS[role].id === 'string');
    }
  });
});

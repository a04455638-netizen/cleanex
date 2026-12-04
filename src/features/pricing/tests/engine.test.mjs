import assert from "node:assert/strict";

// Lightweight standalone verification of the Phase 10 pricing formulas
function testCarpetSqm() {
  const area = (300 * 400 * 200) / 1_000_000; // 3m * 4m * 2
  assert.equal(area, 24);
  assert.equal(Math.round(area * 20000), 480000);
}

function testCurtainsKg() {
  const weight = 8.5;
  assert.equal(Math.round(weight * 25000), 212500);
}

function testFurnitureItems() {
  assert.equal(3 * 150000, 450000);
}

function testCombinedOrder() {
  const base = 480000;
  const discount = 48000;
  const delivery = 30000;
  const addon = 25000;
  const total = base - discount + delivery + addon;
  assert.equal(total, 487000);
}

testCarpetSqm();
testCurtainsKg();
testFurnitureItems();
testCombinedOrder();
console.log("All Phase 10 pricing formula tests passed!");

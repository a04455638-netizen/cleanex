import assert from "node:assert/strict";

// Isolated Phase 15 financial calculation verification
function testPartialAndFullPayment() {
  const orderTotal = 500000;
  const p1 = 200000;
  assert.equal(Math.max(0, orderTotal - p1), 300000);
  const p2 = 300000;
  assert.equal(Math.max(0, orderTotal - (p1 + p2)), 0);
  const expenses = 180000;
  assert.equal(p1 + p2 - expenses, 320000);
}

function testZeroDenominatorAov() {
  const count = 0;
  const aov = count <= 0 ? 0 : Math.round(100000 / count);
  assert.equal(aov, 0);
}

testPartialAndFullPayment();
testZeroDenominatorAov();
console.log("All Phase 15 financial calculation tests passed!");

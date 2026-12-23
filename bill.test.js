// Run with: npm test
// Don't change this file. Make your code in bill.js pass these tests.
import { test } from "node:test";
import assert from "node:assert/strict";
import { calculateBill } from "./bill.js";

test("basic plan with nothing used costs only the base fee", () => {
  assert.equal(calculateBill("basic", 0, 0, 0), 2);
});

test("plus and pro base fees", () => {
  assert.equal(calculateBill("plus", 0, 0, 0), 5);
  assert.equal(calculateBill("pro", 0, 0, 0), 10);
});

test("usage inside the allowance adds nothing", () => {
  assert.equal(calculateBill("plus", 100, 50, 1), 5);
  assert.equal(calculateBill("pro", 300, 1000, 5), 10);
});

test("extra minutes: first 100 at $0.05, the rest at $0.03", () => {
  assert.equal(calculateBill("basic", 60, 0, 0), 5);     // 2 + 60 * 0.05
  assert.equal(calculateBill("basic", 150, 0, 0), 8.5);  // 2 + 100 * 0.05 + 50 * 0.03
});

test("extra SMS cost $0.02 each, and pro has unlimited SMS", () => {
  assert.equal(calculateBill("basic", 0, 50, 0), 3);
  assert.equal(calculateBill("pro", 0, 5000, 0), 10);
});

test("extra data costs $1.50 per GB, rounded up to the next whole GB", () => {
  assert.equal(calculateBill("basic", 0, 0, 0.2), 3.5);  // 1 GB charged
  assert.equal(calculateBill("plus", 0, 0, 2.3), 8);     // 1.3 GB extra -> 2 GB charged -> 5 + 3
});

test("bills over $20 get 10% off, rounded to cents", () => {
  assert.equal(calculateBill("basic", 0, 0, 13), 19.35);  // 2 + 13 * 1.5 = 21.50 -> 10% off
  assert.equal(calculateBill("pro", 900, 0, 12), 36.45);  // 10 + 5 + 15 + 10.5 = 40.50 -> 10% off
});

test("a bill of exactly $20 gets no discount", () => {
  assert.equal(calculateBill("basic", 0, 0, 12), 20);     // 2 + 12 * 1.5 = 20
});

test("an unknown plan returns the text 'Invalid plan'", () => {
  assert.equal(calculateBill("gold", 10, 10, 1), "Invalid plan");
});

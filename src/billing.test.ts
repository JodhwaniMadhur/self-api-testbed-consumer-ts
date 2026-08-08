import { expect, test } from "bun:test";
import { largestCharge, totalRevenue } from "./billing";

const PAYLOAD = {
  data: [
    { id: "ch_1", amount: { dollars: 12, cents: 0 }, currency: "usd" },
    { id: "ch_2", amount: { dollars: 8, cents: 0 }, currency: "usd" },
  ],
};

test("totalRevenue sums every charge", () => {
  expect(totalRevenue(PAYLOAD)).toBe(2000);
});

test("largestCharge finds the biggest", () => {
  expect(largestCharge(PAYLOAD)).toBe(1200);
});

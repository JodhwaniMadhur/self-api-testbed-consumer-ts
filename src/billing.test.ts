import { expect, test } from "bun:test";
import { largestCharge, totalRevenue } from "./billing";

const PAYLOAD = {
  data: [
    { id: "ch_1", amount: { cents: 1200, dollars: 12 }, currency: "usd" },
    { id: "ch_2", amount: { cents: 800, dollars: 8 }, currency: "usd" },
  ],
};

test("totalRevenue sums every charge", () => {
  expect(totalRevenue(PAYLOAD)).toBe(2000);
});

test("largestCharge finds the biggest", () => {
  expect(largestCharge(PAYLOAD)).toBe(1200);
});

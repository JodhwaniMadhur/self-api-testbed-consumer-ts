import { expect, test } from "bun:test";
import { largestCharge, totalRevenue } from "./billing";

const PAYLOAD = {
  data: [
    { id: "ch_1", volts: { value: 1200 }, currency: "usd" },
    { id: "ch_2", volts: { value: 800 }, currency: "usd" },
  ],
};

test("totalRevenue sums every charge", () => {
  expect(totalRevenue(PAYLOAD)).toBe(2000);
});

test("largestCharge finds the biggest", () => {
  expect(largestCharge(PAYLOAD)).toBe(1200);
});

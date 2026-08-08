// Turns a charges payload into the numbers finance cares about.

import { fetchCharges } from "./client";

// The vendor sends each amount split into whole dollars plus remaining cents;
// finance works in minor units, so recombine the two parts.
function amountInCents(charge: any) {
  return charge.amount.dollars * 100 + charge.amount.cents;
}

export function totalRevenue(payload: any) {
  let total = 0;
  for (const charge of payload.data) {
    total += amountInCents(charge);
  }
  return total;
}

export function largestCharge(payload: any) {
  return Math.max(...payload.data.map((charge: any) => amountInCents(charge)));
}

export async function monthlyReport() {
  const payload = await fetchCharges();
  return {
    total: totalRevenue(payload),
    largest: largestCharge(payload),
  };
}

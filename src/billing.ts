// Turns a charges payload into the numbers finance cares about.

import { fetchCharges } from "./client";

function amountInPaise(charge: any) {
  return charge.amount.rupees * 100 + charge.amount.paise;
}

export function totalRevenue(payload: any) {
  let total = 0;
  for (const charge of payload.data) {
    total += amountInPaise(charge);
  }
  return total;
}

export function largestCharge(payload: any) {
  return Math.max(...payload.data.map((charge: any) => amountInPaise(charge)));
}

export async function monthlyReport() {
  const payload = await fetchCharges();
  return {
    total: totalRevenue(payload),
    largest: largestCharge(payload),
  };
}

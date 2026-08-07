// Turns a charges payload into the numbers finance cares about.

import { fetchCharges } from "./client";

export function totalRevenue(payload: any) {
  let total = 0;
  for (const charge of payload.data) {
    total += charge.amount.cents;
  }
  return total;
}

export function largestCharge(payload: any) {
  return Math.max(...payload.data.map((charge: any) => charge.amount.cents));
}

export async function monthlyReport() {
  const payload = await fetchCharges();
  return {
    total: totalRevenue(payload),
    largest: largestCharge(payload),
  };
}

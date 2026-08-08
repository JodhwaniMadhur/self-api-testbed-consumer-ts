// Turns a charges payload into the numbers finance cares about.

import { fetchCharges } from "./client";

// The vendor sends each amount split across two fields: whole rupees plus the
// remaining paise (0-99). Together they are one quantity, so work in paise.
function amountInMinorUnits(charge: any) {
  return charge.amount.rupees * 100 + charge.amount.paise;
}

export function totalRevenue(payload: any) {
  let total = 0;
  for (const charge of payload.data) {
    total += amountInMinorUnits(charge);
  }
  return total;
}

export function largestCharge(payload: any) {
  return Math.max(...payload.data.map((charge: any) => amountInMinorUnits(charge)));
}

export async function monthlyReport() {
  const payload = await fetchCharges();
  return {
    total: totalRevenue(payload),
    largest: largestCharge(payload),
  };
}

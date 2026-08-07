// Thin wrapper over the Acme Charges API.

const BASE = "https://api.acme.test";

export async function fetchCharges() {
  const res = await fetch(`${BASE}/v1/charges`);
  return res.json();
}

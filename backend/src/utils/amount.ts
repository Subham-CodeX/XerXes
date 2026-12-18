const STROOPS_PER_XLM = 10000000n;

export function xlmToStroops(amount: string): bigint {
  const normalized = amount.trim();

  if (!/^\d+(\.\d{1,7})?$/.test(normalized)) {
    throw new Error("Invalid XLM amount");
  }

  const [whole, fraction = ""] = normalized.split(".");

  return (
    BigInt(whole) * STROOPS_PER_XLM +
    BigInt(fraction.padEnd(7, "0"))
  );
}

export function stroopsToXlm(stroops: bigint): string {
  if (stroops < 0n) {
    throw new Error("Amount cannot be negative");
  }

  const whole = stroops / STROOPS_PER_XLM;

  const fraction = (
    stroops % STROOPS_PER_XLM
  ).toString().padStart(7, "0");

  return `${whole}.${fraction}`;
}
import { customAlphabet } from "nanoid";

const alphanumeric = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const digits = "0123456789";

export function generateTrackingNumber() {
  const nanoid = customAlphabet(alphanumeric, 10);
  return `TRK-${nanoid()}`;
}

export function generateOrderNumber() {
  const nanoid = customAlphabet(digits, 5);
  return `ORD-${nanoid()}`;
}

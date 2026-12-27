import crypto from "node:crypto";

export function parseJson(value, fallback = []) {
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

export function clean(value) {
  return String(value || "").trim();
}

export function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean(value));
}

export function validateUrl(value) {
  if (!clean(value)) return true;
  try {
    const url = new URL(clean(value));
    return ["http:", "https:"].includes(url.protocol);
  } catch {
    return false;
  }
}

export function applicationReference() {
  return `SYN-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
}

export function isIsoDate(value) {
  const date = new Date(value);
  return !Number.isNaN(date.getTime());
}

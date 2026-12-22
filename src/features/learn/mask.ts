// Finds what is worth hiding in a line: numbers with their unit, and key words written in CAPITALS.
const KEY = /(\d[\d,.]*(?:°\d*'?)?(?:\s?(?:km²|km|cm|m|%|crore|lakh|min|years)(?![a-z]))?%?|\b[A-Z]{2,}(?:[-\s][A-Z]{2,})*\b)/g;
const PLAIN = new Set(["NOT", "AND", "TWO", "ALL", "IN", "OF", "THE", "ONE", "NO", "BOTH", "RAS", "RPSC", "PYQ", "MP", "UP"]);

export interface Piece {
  text: string;
  hidden: boolean;
}

export function maskPieces(line: string): Piece[] {
  return line
    .split(KEY)
    .filter((p) => p !== "")
    .map((text) => ({ text, hidden: new RegExp(`^${KEY.source}$`).test(text) && !PLAIN.has(text) }));
}

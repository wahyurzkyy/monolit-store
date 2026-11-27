export const colorSwatches: Record<string, string> = {
  Hitam: "#111111",
  Bone: "#e8e2d6",
  "Abu Gelap": "#4a4a4a",
  Krem: "#e6dcc6",
  Navy: "#1f2a44",
  Olive: "#5a5b3f",
  Beige: "#d8c9ae",
  Khaki: "#b7a57a",
  Natural: "#e3d6be",
};

export function colorHex(color: string): string {
  return colorSwatches[color] ?? "#8a8a8a";
}

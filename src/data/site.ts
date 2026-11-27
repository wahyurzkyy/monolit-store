export const site = {
  name: "MONOLIT",
  tagline: "Premium Brutalist Streetwear",
  description:
    "Brand streetwear independen dengan siluet oversized dan boxy, bahan heavyweight, dan desain minimal yang tegas.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /** Isi dengan format 62xxxxxxxxxx, tanpa spasi atau tanda plus. */
  whatsapp: "",
  email: "",
  instagram: "",
  address: "",
  hours: "",
} as const;

export function isConfigured(value: string | undefined): value is string {
  return Boolean(value && value.trim().length > 0);
}

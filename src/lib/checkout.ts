export type CheckoutInput = {
  name: string;
  whatsapp: string;
  address: string;
  city: string;
  district: string;
  postalCode: string;
  note?: string;
};

export type CheckoutErrors = Partial<Record<keyof CheckoutInput, string>>;

export function validateCheckout(input: CheckoutInput): CheckoutErrors {
  const errors: CheckoutErrors = {};

  if (!input.name.trim()) {
    errors.name = "Nama lengkap wajib diisi.";
  }

  const phoneDigits = input.whatsapp.replace(/\D/g, "");
  if (!phoneDigits) {
    errors.whatsapp = "Nomor WhatsApp wajib diisi.";
  } else if (phoneDigits.length < 9 || phoneDigits.length > 15) {
    errors.whatsapp = "Nomor WhatsApp harus 9–15 digit.";
  }

  if (!input.address.trim()) {
    errors.address = "Alamat lengkap wajib diisi.";
  }
  if (!input.city.trim()) {
    errors.city = "Kota wajib diisi.";
  }
  if (!input.district.trim()) {
    errors.district = "Kecamatan wajib diisi.";
  }
  if (!/^\d{5}$/.test(input.postalCode.trim())) {
    errors.postalCode = "Kode pos harus 5 digit angka.";
  }

  return errors;
}

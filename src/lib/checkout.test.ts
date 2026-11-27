import { describe, expect, it } from "vitest";
import { validateCheckout, type CheckoutInput } from "./checkout";

const valid: CheckoutInput = {
  name: "Budi Santoso",
  whatsapp: "081234567890",
  address: "Jl. Contoh No. 12",
  city: "Bandung",
  district: "Coblong",
  postalCode: "40132",
  note: "",
};

describe("validateCheckout", () => {
  it("menerima data lengkap", () => {
    expect(validateCheckout(valid)).toEqual({});
  });

  it("menolak nama kosong", () => {
    expect(validateCheckout({ ...valid, name: "   " })).toHaveProperty("name");
  });

  it("menolak nomor WhatsApp terlalu pendek", () => {
    expect(validateCheckout({ ...valid, whatsapp: "12345" })).toHaveProperty("whatsapp");
  });

  it("menolak alamat kosong", () => {
    expect(validateCheckout({ ...valid, address: "" })).toHaveProperty("address");
  });

  it("menolak kota dan kecamatan kosong", () => {
    expect(validateCheckout({ ...valid, city: "" })).toHaveProperty("city");
    expect(validateCheckout({ ...valid, district: "" })).toHaveProperty("district");
  });

  it("menolak kode pos yang bukan 5 digit", () => {
    expect(validateCheckout({ ...valid, postalCode: "401" })).toHaveProperty("postalCode");
    expect(validateCheckout({ ...valid, postalCode: "4013a" })).toHaveProperty("postalCode");
  });

  it("tidak mewajibkan catatan", () => {
    expect(validateCheckout({ ...valid, note: "" })).toEqual({});
  });
});

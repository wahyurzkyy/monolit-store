import { describe, expect, it } from "vitest";
import { formatRupiah } from "./format";

describe("formatRupiah", () => {
  it("memformat ribuan dengan titik tanpa spasi setelah Rp", () => {
    expect(formatRupiah(149000)).toBe("Rp149.000");
  });

  it("memformat nol", () => {
    expect(formatRupiah(0)).toBe("Rp0");
  });

  it("memformat jutaan", () => {
    expect(formatRupiah(1250000)).toBe("Rp1.250.000");
  });
});

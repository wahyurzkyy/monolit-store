"use client";

import { useState } from "react";
import { Ruler } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { sizeGuideNotes, sizeGuideRows } from "@/data/sizeGuide";

export function SizeGuideDialog({ productName }: { productName: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-concrete underline underline-offset-4 transition-colors hover:text-ink"
      >
        <Ruler size={13} aria-hidden="true" />
        Panduan ukuran
      </button>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title={`Panduan ukuran — ${productName}`}
      >
        <div className="p-5">
          <p className="text-sm leading-relaxed text-charcoal/75">
            Ukuran dalam centimeter. Bandingkan dengan pakaian yang sudah kamu miliki, bukan
            dengan badan langsung.
          </p>

          <div className="mt-5 overflow-x-auto border border-line">
            <table className="w-full min-w-[320px] border-collapse text-sm">
              <thead className="bg-ink text-bone">
                <tr>
                  <th scope="col" className="px-3 py-2.5 text-left font-mono text-[9px] uppercase tracking-[0.18em]">
                    Ukuran
                  </th>
                  <th scope="col" className="px-3 py-2.5 text-left font-mono text-[9px] uppercase tracking-[0.18em]">
                    Dada
                  </th>
                  <th scope="col" className="px-3 py-2.5 text-left font-mono text-[9px] uppercase tracking-[0.18em]">
                    Panjang
                  </th>
                  <th scope="col" className="px-3 py-2.5 text-left font-mono text-[9px] uppercase tracking-[0.18em]">
                    Bahu
                  </th>
                </tr>
              </thead>
              <tbody>
                {sizeGuideRows.map((row, index) => (
                  <tr key={row.size} className={index % 2 === 0 ? "bg-paper" : "bg-bone"}>
                    <th scope="row" className="px-3 py-2.5 font-mono text-xs font-medium">
                      {row.size}
                    </th>
                    <td className="px-3 py-2.5 tabular-nums">{row.chest}</td>
                    <td className="px-3 py-2.5 tabular-nums">{row.length}</td>
                    <td className="px-3 py-2.5 tabular-nums">{row.shoulder}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="mt-5 space-y-2 text-sm leading-relaxed text-charcoal/75">
            {sizeGuideNotes.map((note) => (
              <li key={note} className="flex gap-2">
                <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-ink" />
                <span>{note}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Tutup
            </Button>
          </div>
        </div>
      </Dialog>
    </>
  );
}

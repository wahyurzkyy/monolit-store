"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

type Status = "idle" | "error" | "info";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      return;
    }
    setStatus("info");
  };

  return (
    <section className="bg-lime text-ink">
      <Container className="grid gap-8 py-14 lg:grid-cols-12 lg:items-end lg:py-20">
        <div className="lg:col-span-7">
          <p className="font-mono text-[9px] uppercase tracking-[0.26em]">06 — Newsletter</p>
          <h2 className="mt-4 font-display text-[clamp(2.5rem,6vw,5rem)] uppercase leading-[0.9] tracking-display">
            Jangan lewatkan drop berikutnya.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed">
            Jadilah yang pertama mengetahui koleksi terbaru, rilisan eksklusif, dan kabar dari
            kami.
          </p>
        </div>

        <div className="lg:col-span-5">
          <form onSubmit={submit} noValidate className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Alamat email
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (status !== "idle") setStatus("idle");
              }}
              placeholder="email@kamu.com"
              autoComplete="email"
              aria-invalid={status === "error"}
              aria-describedby="newsletter-status"
              className="min-w-0 flex-1 border border-ink bg-transparent px-4 py-3.5 text-sm placeholder:text-ink/50 focus:bg-bone focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 border border-ink bg-ink px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-lime transition-colors hover:bg-charcoal"
            >
              Daftar sekarang
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </form>
          <p
            id="newsletter-status"
            aria-live="polite"
            className="mt-3 min-h-4 text-xs leading-relaxed"
          >
            {status === "error" ? "Masukkan alamat email yang valid." : null}
            {status === "info"
              ? "Newsletter belum terhubung ke backend, jadi emailmu tidak disimpan. Pantau halaman ini atau kontak resmi MONOLIT untuk kabar drop berikutnya."
              : null}
          </p>
        </div>
      </Container>
    </section>
  );
}

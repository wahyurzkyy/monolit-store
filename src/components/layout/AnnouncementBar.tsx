const messages = [
  "DROP 01 SUDAH TERSEDIA",
  "15 ITEM TERBATAS",
  "ONGKIR DIKONFIRMASI VIA WHATSAPP",
  "PREMIUM BRUTALIST STREETWEAR",
];

export function AnnouncementBar() {
  const track = [...messages, ...messages];

  return (
    <div className="relative overflow-hidden bg-ink py-2 text-lime">
      <p className="sr-only">
        DROP 01 sudah tersedia. 15 item terbatas. Ongkir dikonfirmasi via WhatsApp.
      </p>
      <div aria-hidden="true" className="marquee-track">
        {track.map((message, index) => (
          <span
            key={`${message}-${index}`}
            className="flex shrink-0 items-center gap-6 pr-6 font-mono text-[9px] uppercase tracking-[0.28em]"
          >
            {message}
            <span className="text-bone/40">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

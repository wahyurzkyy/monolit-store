import { BrandStory } from "@/components/home/BrandStory";
import { CampaignBanner } from "@/components/home/CampaignBanner";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { Hero } from "@/components/home/Hero";
import { Lookbook } from "@/components/home/Lookbook";
import { Newsletter } from "@/components/home/Newsletter";
import { ProductRail } from "@/components/home/ProductRail";
import { products } from "@/data/products";

export default function HomePage() {
  const newArrivals = products.filter((product) => product.isNew).slice(0, 4);
  const featured = products.filter((product) => product.isFeatured).slice(0, 4);

  return (
    <>
      <Hero />
      <CategoryGrid />
      <ProductRail
        index="02"
        eyebrow="New Arrivals"
        title="Baru di DROP 01."
        description="Enam item pertama dari koleksi perdana. Stok terbatas, tidak ada produksi ulang untuk drop ini."
        products={newArrivals}
        href="/produk?sort=terbaru"
        linkLabel="Lihat semua produk"
        priority
      />
      <CampaignBanner />
      <ProductRail
        index="03"
        eyebrow="Pilihan Kami"
        title="Yang kami pakai."
        description="Empat item yang kami pilih untuk mewakili DROP 01 — dari kaos oversized sampai topi dan tote."
        products={featured}
      />
      <BrandStory />
      <Lookbook />
      <Newsletter />
    </>
  );
}

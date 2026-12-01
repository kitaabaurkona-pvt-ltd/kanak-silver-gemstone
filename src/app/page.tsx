import HeroCarousel from "@/components/home/HeroCarousel";
import {
  CategoryCircles,
  CollectionsGrid,
  GiftingTiles,
  HimHerBanners,
  MarqueeStrip,
  OccasionTiles,
  OfferSlider,
  PromoBanners,
  ShopByGemstone,
  StoreBanner,
  Testimonials,
  USPStrip,
} from "@/components/home/Sections";
import ProductRail from "@/components/product/ProductRail";
import RecentlyViewed from "@/components/product/RecentlyViewed";
import { getRail } from "@/lib/catalog";

export default async function Home() {
  const [best, fresh, gems, under, men] = await Promise.all([
    getRail("bestsellers"),
    getRail("new"),
    getRail("gemstone"),
    getRail("under-1999"),
    getRail("men"),
  ]);
  return (
    <>
      <HeroCarousel />
      <MarqueeStrip />
      <CategoryCircles />
      <ProductRail eyebrow="Most loved" title="Bestsellers" subtitle="Our most-loved pieces, reordered again and again" products={best} href="/collections/bestsellers" />
      <OfferSlider />
      <GiftingTiles />
      <CollectionsGrid />
      <ProductRail eyebrow="Just landed" title="Fresh Drops" subtitle="New from the Kanak studio this month" products={fresh} href="/collections/new-arrivals" tone="sky" autoplay={5000} />
      <ShopByGemstone />
      <OccasionTiles />
      <HimHerBanners />
      <ProductRail eyebrow="Certified stones" title="Natural Gemstone Favourites" subtitle="Hand-set in 925 sterling silver" products={gems} href="/collections/gemstone" tone="mint" />
      <PromoBanners />
      <ProductRail eyebrow="Gift-ready" title="Most Gifted Under ₹1,999" products={under} href="/collections/under-1999" tone="blush" autoplay={5500} />
      <Testimonials />
      <ProductRail eyebrow="For him" title="Men's Silver" subtitle="Chains, signets and bracelets with weight" products={men} href="/collections/men" />
      <StoreBanner />
      <USPStrip />
      <RecentlyViewed />
    </>
  );
}

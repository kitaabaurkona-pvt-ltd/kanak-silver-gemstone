import HeroCarousel from "@/components/home/HeroCarousel";
import {
  CategoryCircles,
  CollectionsGrid,
  GiftingTiles,
  HimHerBanners,
  OccasionTiles,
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
      <USPStrip />
      <CategoryCircles />
      <ProductRail title="Bestsellers" subtitle="Our most-loved pieces, reordered again and again" products={best} href="/collections/bestsellers" />
      <GiftingTiles />
      <CollectionsGrid />
      <ShopByGemstone />
      <ProductRail title="Fresh Drops" subtitle="Just landed from the Kanak studio" products={fresh} href="/collections/new-arrivals" />
      <OccasionTiles />
      <HimHerBanners />
      <ProductRail title="Natural Gemstone Favourites" subtitle="Certified stones, hand-set in 925 silver" products={gems} href="/collections/gemstone" />
      <PromoBanners />
      <ProductRail title="Most Gifted Under ₹1,999" products={under} href="/collections/under-1999" />
      <Testimonials />
      <ProductRail title="Men's Silver" subtitle="Chains, signets and bracelets with weight" products={men} href="/collections/men" />
      <StoreBanner />
      <RecentlyViewed />
    </>
  );
}

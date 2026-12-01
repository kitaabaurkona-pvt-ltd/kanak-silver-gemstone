import type { Metadata } from "next";
import StoreList from "@/components/pages/StoreList";
import ContentShell from "@/components/layout/ContentShell";

export const metadata: Metadata = { title: "Store Locator" };

export default function StoreLocator() {
  return (
    <ContentShell title="Find a Kanak Store" eyebrow="Store locator" intro="Try on our collections, get your ring size measured and get free lifetime cleaning at any of our stores.">
      <StoreList />
    </ContentShell>
  );
}

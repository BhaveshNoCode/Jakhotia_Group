import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { GalleryGrid } from "@/components/GalleryGrid";
import { logisticsGallery } from "@/lib/site";

export const metadata: Metadata = {
  title: "Logistics and Transport",
  description: "Logistics and Transport",
  alternates: { canonical: "/logistics-and-transport" },
};

export default function LogisticsGalleryPage() {
  return (
    <>
      <PageHero
        crumb="LOGISTICS AND TRANSPORT"
        eyebrow="Logistics and Transport"
        title="Logistics and Transport"
        image="/images/gallery/logistics/pic-65.jpg"
      />
      <section className="section-space">
        <div className="container-x">
          <GalleryGrid images={logisticsGallery} />
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { GalleryGrid } from "@/components/GalleryGrid";
import { plantGallery } from "@/lib/site";

export const metadata: Metadata = {
  title: "Jakhotia Plant",
  description: "Jakhotia Plant",
  alternates: { canonical: "/jakhotia-group-plant-gallery" },
};

export default function PlantGalleryPage() {
  return (
    <>
      <PageHero
        crumb="JAKHOTIA PLANT"
        title="Jakhotia Plant"
        image="/images/gallery/plant/pic-48.jpg"
      />
      <section className="section-space">
        <div className="container-x">
          <GalleryGrid images={plantGallery} />
        </div>
      </section>
    </>
  );
}

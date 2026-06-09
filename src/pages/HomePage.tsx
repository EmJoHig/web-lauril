import React from "react";
import Hero from "../components/sections/Hero";
import Categories from "../components/sections/Categories";
import Benefits from "../components/sections/Benefits";
import HowToBuy from "../components/sections/HowToBuy";
import DownloadPriceList from "../components/sections/DownloadPriceList";

type HomePageProps = {
  onOpenPdf: () => void;
};

export default function HomePage({ onOpenPdf }: HomePageProps) {
  return (
    <>
      <Hero onOpenPdf={onOpenPdf} />
      <Categories />
      <Benefits />
      <HowToBuy />
      <DownloadPriceList onOpenPdf={onOpenPdf} />
    </>
  );
}

import { Hero } from "@/components/Hero";
import { Bridge } from "@/components/Bridge";
import { SelectedWork } from "@/components/SelectedWork";
import { Principles } from "@/components/Principles";
import { Speaking } from "@/components/Speaking";
import { Writing } from "@/components/Writing";
import { ContactCTA } from "@/components/ContactCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Bridge />
      <SelectedWork />
      <Principles />
      <Speaking />
      <Writing />
      <ContactCTA />
    </>
  );
}

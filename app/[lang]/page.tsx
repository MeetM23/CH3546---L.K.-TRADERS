import { Collection } from "@/components/home/Collection";
import { GrainStudy } from "@/components/home/GrainStudy";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { Principles } from "@/components/home/Principles";
import { Supply } from "@/components/home/Supply";
import { ContactCta } from "@/components/shared/ContactCta";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("home");

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Collection />
      <GrainStudy />
      <Supply />
      <Principles />
      <ContactCta />
    </>
  );
}

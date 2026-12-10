import { CinematicMotion } from "@/features/cinematic-motion/cinematic-motion";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Hero } from "@/components/sections/hero";
import { Introduction } from "@/components/sections/introduction";
import { Missions } from "@/components/sections/missions";
import { Family } from "@/components/sections/family";
import { VisitTools } from "@/components/sections/visit-tools";
import { Passport } from "@/components/sections/passport";
import { Practical } from "@/components/sections/practical";
import { Closing } from "@/components/sections/closing";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="tresc" tabIndex={-1}>
        <Hero />
        <Introduction />
        <Missions />
        <Passport />
        <Family />
        <VisitTools />
        <Practical />
        <Closing />
        <CinematicMotion />
      </main>
      <SiteFooter />
    </>
  );
}

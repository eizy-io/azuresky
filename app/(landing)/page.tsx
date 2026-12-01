import { Suspense } from "react";
import { EnergySection } from "@/components/sections/energy-section";
import { LandingHero } from "@/components/sections/landing-hero";
import { LowerPage, LowerPageSkeleton } from "@/components/sections/lower-page";
import { SiteHeader } from "@/components/ui/site-header";
import { getLandingPage } from "@/lib/api/landing";
import { getLowerPage } from "@/lib/api/lower-page";

async function LowerContent({
  content,
}: {
  content: ReturnType<typeof getLowerPage>;
}) {
  return <LowerPage content={await content} />;
}

export default function Page() {
  const { navigation, hero, energy } = getLandingPage();
  const lowerContent = getLowerPage();

  return (
    <>
      <SiteHeader content={navigation} />
      <main id="main-content" tabIndex={-1}>
        <LandingHero content={hero} />
        <EnergySection content={energy} />
        <Suspense fallback={<LowerPageSkeleton />}>
          <LowerContent content={lowerContent} />
        </Suspense>
      </main>
    </>
  );
}

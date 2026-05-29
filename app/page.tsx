import { Hero } from "@/components/home/Hero";
import { HowFirmWorks } from "@/components/home/HowFirmWorks";
import { ModelLibraryPreview } from "@/components/home/ModelLibraryPreview";
import { GeneralExchange } from "@/components/home/GeneralExchange";
import { WhoWeAre } from "@/components/home/WhoWeAre";
import { Performance } from "@/components/home/Performance";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HowFirmWorks />
      <ModelLibraryPreview />
      <GeneralExchange />
      <WhoWeAre />
      <Performance />
    </>
  );
}

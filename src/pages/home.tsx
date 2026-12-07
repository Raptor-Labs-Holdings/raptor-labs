import { ScrollScrub } from "@/components/scroll-scrub/scroll-scrub";
import { Compare } from "@/components/site/compare";
import { Contact } from "@/components/site/contact";
import { Industries } from "@/components/site/industries";
import { Mission } from "@/components/site/mission";
import { Outcomes } from "@/components/site/outcomes";
import { Process } from "@/components/site/process";
import { Services } from "@/components/site/services";
import { Team } from "@/components/site/team";
import { scrollScrubScenes, scrollScrubTheme } from "@/scroll-scrub-scenes";

export function HomePage() {
  return (
    <>
      <ScrollScrub scenes={scrollScrubScenes} theme={scrollScrubTheme} />
      <Services />
      <Outcomes />
      <Process />
      <Compare />
      <Industries />
      <Mission />
      <Team />
      <Contact />
    </>
  );
}

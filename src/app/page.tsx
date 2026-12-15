import { Hero } from "@/components/hero";
import { WrapSection } from "@/components/wrap-section";
import { AboutSection } from "@/components/about-section";
import { EventsSection } from "@/components/events-section";
import { ScheduleSection } from "@/components/schedule-section";
import { TeamSection } from "@/components/team-section";
import { OrganizersSection } from "@/components/organizers-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WrapSection />
      <AboutSection />
      <EventsSection />
      <ScheduleSection />
      <TeamSection />
      <OrganizersSection />
    </>
  );
}

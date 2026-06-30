"use client";

import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { IntroStory } from "@/components/sections/IntroStory";
import { LoadingSequence } from "@/components/ui/LoadingSequence";
import { ProjectsShowcase } from "@/components/sections/ProjectsShowcase";
import { Services } from "@/components/sections/Services";
import { SkillsGalaxy } from "@/components/sections/SkillsGalaxy";
import { SocialSection } from "@/components/sections/SocialSection";
// import SocialSection from "@/components/sections/SocialSection";
import { useState } from "react";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading && <LoadingSequence onComplete={() => setIsLoading(false)} />}
      
      {!isLoading && (
        <div className="relative w-full overflow-hidden">
          <Hero />
          <IntroStory />
          <SocialSection/>
          <SkillsGalaxy />
          <Experience />
          <ProjectsShowcase />
          <Services />
          <Contact />
        </div>
      )}
    </>
  );
}

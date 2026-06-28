"use client";

import { useState } from "react";
import { LoadingSequence } from "@/components/ui/LoadingSequence";
import { Hero } from "@/components/sections/Hero";
import { IntroStory } from "@/components/sections/IntroStory";
import { SkillsGalaxy } from "@/components/sections/SkillsGalaxy";
import { Experience } from "@/components/sections/Experience";
import { ProjectsShowcase } from "@/components/sections/ProjectsShowcase";
import { Services } from "@/components/sections/Services";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading && <LoadingSequence onComplete={() => setIsLoading(false)} />}
      
      {!isLoading && (
        <div className="relative w-full overflow-hidden">
          <Hero />
          <IntroStory />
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

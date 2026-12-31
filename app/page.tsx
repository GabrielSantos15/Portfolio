import Image from "next/image";
import Hero from "./components/sections/Hero";
import Header from "./components/ui/Header";
import About from "./components/sections/About";
import SkillsMarquee from "./components/sections/SkillsMarquee";
import ServiceCards from "./components/sections/ServiceCards";
import GsapMarquee from "./components/ui/GsapMarquee";
import ProjectShowcase from "./components/sections/ProjectShowcase";
import Timeline from "./components/ui/Timeline/Timeline";
import { experience } from "./data/experiencia";
import { formacao } from "./data/formacao";
import Contact from "./components/sections/Contact";

export default function Home() {
  return (
    <main>
      <Header initialTransparent></Header>
      <Hero ></Hero>
      <About></About>
      <SkillsMarquee></SkillsMarquee>
      <ServiceCards></ServiceCards>
      <GsapMarquee></GsapMarquee>
      <ProjectShowcase></ProjectShowcase>
      <Timeline
        entries={experience}
        title="Experiência"
        subtitle="Vivência corporativa que converte aprendizado em resultados, construindo sistemas eficientes através de colaboração e inovação."
      />
      <Timeline
        entries={formacao}
        title="Formação"
        subtitle="
        Formação que conecta conhecimento, prática e visão de futuro para
        criar tecnologia com propósito.
      "
      />
      <Contact></Contact>
      
    </main>
  );
}

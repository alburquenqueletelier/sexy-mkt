import HeroSection from "./components/HeroSection";
import RealidadSection from "./components/RealidadSection";
import PilaresSection from "./components/PilaresSection";
import IndustriasSection from "./components/IndustriasSection";
import PerfilesSection from "./components/PerfilesSection";
import EspaciosSection from "./components/EspaciosSection";
import ContenidosSection from "./components/ContenidosSection";
import PilaresTemSection from "./components/PilaresTemSection";
import DetallesSection from "./components/DetallesSection";
import MediaKitSection from "./components/MediaKitSection";
import BulbSection from "./components/BulbSection";
import MediaPartnerCTA from "./components/MediaPartnerCTA";
import FooterSection from "./components/FooterSection";
import AnimatedSection from "./components/AnimatedSection";

export default function Page() {
  return (
    <main>
      <AnimatedSection><HeroSection /></AnimatedSection>
      <AnimatedSection><RealidadSection /></AnimatedSection>
      <AnimatedSection><PilaresSection /></AnimatedSection>
      <AnimatedSection><IndustriasSection /></AnimatedSection>
      <AnimatedSection><PerfilesSection /></AnimatedSection>
      <AnimatedSection><EspaciosSection /></AnimatedSection>
      <AnimatedSection><ContenidosSection /></AnimatedSection>
      <AnimatedSection><PilaresTemSection /></AnimatedSection>
      <AnimatedSection><DetallesSection /></AnimatedSection>
      <AnimatedSection><MediaKitSection /></AnimatedSection>
      <AnimatedSection><BulbSection /></AnimatedSection>
      <AnimatedSection><MediaPartnerCTA /></AnimatedSection>
      <AnimatedSection><FooterSection /></AnimatedSection>
    </main>
  );
}

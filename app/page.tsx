import SceneBackground from "./components/SceneBackground";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Certifications from "./sections/Certifications";
import Footer from "./sections/Footer";

export default function Home() {
  return (
    <>
      <SceneBackground />
      <main className="relative z-10 flex min-h-screen w-full flex-col overflow-x-hidden">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Footer />
      </main>
    </>
  );
}

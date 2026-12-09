/**
 * The single-page portfolio. Sections are Server Components; only interactive
 * pieces (chat, demo, skill map, overlays) ship JavaScript.
 */
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CommandPalette from "@/components/layout/CommandPalette";
import RecruiterMode from "@/components/recruiter/RecruiterMode";
import Hero from "@/components/hero/Hero";
import About from "@/components/about/About";
import Skills from "@/components/skills/Skills";
import Projects from "@/components/projects/Projects";
import Experience from "@/components/experience/Experience";
import ChatSection from "@/components/chat/ChatSection";
import ChatFab from "@/components/chat/ChatFab";
import Education from "@/components/education/Education";
import Contact from "@/components/contact/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <ChatSection />
        <Education />
        <Contact />
      </main>
      <Footer />

      {/* Overlays (rendered once, opened via lib/events) */}
      <RecruiterMode />
      <CommandPalette />
      <ChatFab />
    </>
  );
}

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Github from "@/components/Github";
import Contact from "@/components/Contact";
import Divider from "@/components/Divider";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Divider />
        <About />
        <Divider />
        <Projects />
        <Divider />
        <Github />
        <Divider />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

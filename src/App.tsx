import Navbar from "./components/layout/NavBar";
import SideRail from "./components/layout/SideRail";
import About from "./components/page/About";
import Hero from "./components/page/Hero";
import Projects from "./components/page/Projects";

export default function App() {
  return (
    <>
      <Navbar />
      <SideRail />

      <main>
        <Hero />
        <Projects />
        <About />
      </main>
    </>
  );
}

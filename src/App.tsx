import Navbar from "./components/layout/NavBar";
import SideRail from "./components/layout/SideRail";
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
      </main>
    </>
  );
}

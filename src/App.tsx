import Navbar from "./components/layout/NavBar";
import SideRail from "./components/layout/SideRail";
import Hero from "./components/page/Hero";

export default function App() {
  return (
    <>
      <Navbar />
      <SideRail />
      <main>
        <Hero />
        {/* phase 4: Projects, About, Contact stack here */}
      </main>
    </>
  );
}

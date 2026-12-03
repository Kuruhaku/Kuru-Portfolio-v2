import SectionShell from "../layout/SectionShell";
import SplashBackground from "../ui/SplashBackground";
import ScrollCue from "../ui/ScrollCue";
import { Parallax } from "react-scroll-parallax";

export default function Hero() {
  return (
    <SectionShell
      id="home"
      className="sticky top-0 grid min-h-[calc(100svh-6rem)] place-items-center"
    >
      <Parallax
        className="absolute inset-0 -z-10"
        translateY={["0px", "-80px"]}
        startScroll={0}
        endScroll={800}
      >
        <SplashBackground />
      </Parallax>

      <Parallax
        translateY={["0px", "-170px"]}
        opacity={[1, 0]}
        startScroll={0}
        endScroll={560}
      >
        <div className="text-center">
          <p className="text-xl font-light tracking-wide">
            An Aspiring Software Engineer
          </p>
          <h1 className="mt-4 text-2xl font-bold">
            Built for the <span className="text-accent">AI Era.</span>
          </h1>
        </div>
      </Parallax>

      <div className="absolute bottom-8 right-6 md:right-16">
        <ScrollCue />
      </div>
    </SectionShell>
  );
}

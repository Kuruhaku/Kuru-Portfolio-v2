import SectionShell from "../layout/SectionShell";
import SplashBackground from "../ui/SplashBackground";
import ScrollCue from "../ui/ScrollCue";

export default function Hero() {
  return (
    <SectionShell id="home" className="sticky top-0 grid place-items-center">
      <SplashBackground />

      <div className="text-center">
        <p className="text-xl font-light tracking-wide">
          An Aspiring Software Engineer
        </p>
        <h1 className="mt-4 text-2xl font-bold">
          Built for the <span className="text-accent">AI Era.</span>
        </h1>
      </div>

      <div className="absolute bottom-8 right-6 md:right-16">
        <ScrollCue />
      </div>
    </SectionShell>
  );
}

import { Hero } from "@/components/Hero";
import { JoinPanel } from "@/components/JoinPanel";
import { Manifesto } from "@/components/Manifesto";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function Page() {
  return (
    <>
      <ScrollReveal />
      <Hero />
      <main id="main">
        <article>
          <Manifesto />
        </article>
        <div
          className="column column-form"
          style={{ paddingBottom: "clamp(4rem,10vh,6rem)" }}
        >
          <JoinPanel />
        </div>
      </main>
    </>
  );
}

import { Hero } from "@/components/Hero";
import { JoinPanel } from "@/components/JoinPanel";
import { Manifesto } from "@/components/Manifesto";

export default function Page() {
  return (
    <>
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

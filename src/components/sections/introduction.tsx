import { Orbit } from "lucide-react";
import { landingCopy } from "@/data/landing-copy";

export function Introduction() {
  return (
    <section className="section introduction" aria-labelledby="intro-title">
      <div className="container introduction-inner">
        <div>
          <p className="eyebrow">O Akademii</p>
          <h2 id="intro-title">
            Tej zimy zwykłe ferie zamieniamy w niezwykłą ekspedycję.
          </h2>
        </div>
        <p>{landingCopy.introduction.body}</p>
        <Orbit
          className="intro-orbit"
          size={310}
          strokeWidth={0.45}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}

import { SectionHeading } from "@/components/ui/section-heading";
import type { ComponentProps } from "react";
import { ExpeditionFields } from "./expedition-fields";

export function Expedition(props: ComponentProps<typeof ExpeditionFields>) {
  return (
    <section
      className="section expedition"
      id="ekspedycja"
      aria-labelledby="expedition-title"
      tabIndex={-1}
    >
      <div className="container">
        <SectionHeading
          id="expedition-title"
          label="Bilety i pakiety"
          title="Wybierz swoją ekspedycję."
        />
        <ExpeditionFields {...props} />
      </div>
    </section>
  );
}

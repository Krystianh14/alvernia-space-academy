import { PassportLauncher } from "@/features/passport/passport-launcher";
import Image from "next/image";
import { Fingerprint, House, Printer } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { landingCopy } from "@/data/landing-copy";

export function Passport() {
  const { title, body, status, privacy, stampNote } = landingCopy.passport;
  return (
    <section
      className="section passport"
      id="paszport"
      aria-labelledby="passport-title"
      tabIndex={-1}
    >
      <div className="container passport-inner">
        <figure className="passport-art">
          <Image
            src="/images/passport/explorer-passport-preview.webp"
            alt="Granatowa książeczka z symbolem orbity i trzema pustymi miejscami na stemple"
            width={900}
            height={900}
            sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1280px) 46vw, 520px"
          />
          <figcaption className="art-credit">
            {landingCopy.hero.artCredit}
          </figcaption>
        </figure>
        <div>
          <SectionHeading
            id="passport-title"
            label={status}
            title={title}
            description={body}
          />
          <p className="section-aside">
            <Fingerprint size={22} aria-hidden="true" />
            {privacy}
          </p>
          <p className="form-note">{stampNote}</p>
          <div className="passport-visit-options">
            <div>
              <House size={18} aria-hidden="true" />
              <div>
                <h3>Przygotuj paszport w domu</h3>
                <p>
                  Stwórz własny paszport, wydrukuj go i zabierz ze sobą na
                  kosmiczną przygodę.
                </p>
              </div>
            </div>
            <div>
              <Printer size={18} aria-hidden="true" />
              <div>
                <h3>Stwórz paszport na miejscu</h3>
                <p>
                  W koncepcji wydarzenia przewidujemy stanowisko do zdjęć i
                  wydruku paszportu.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <PassportLauncher />
    </section>
  );
}

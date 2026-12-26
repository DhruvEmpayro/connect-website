import { MagneticButton } from "@/components/motion/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonJumper } from "@/components/ui/ButtonJumper";
import { Container } from "@/components/ui/Container";
import type { SceneName } from "@/components/ui/jumperScenes";
import { SceneJumper } from "@/components/ui/SceneJumper";

type Props = {
  title: string;
  description: string;
  action?: { label: string; href: string };
  /** The second button, an email to sales. */
  emailSales?: boolean;
  /** What the small person plays before the jumps for the buttons. */
  scene?: SceneName;
};

/** Small enough on phones for both buttons to share one row. */
const BUTTON = "max-sm:h-11 max-sm:px-4 max-sm:text-sm";

/** The closing box of the plain pages. The home page ends with CTASection, and the feature pages with LiveStage. */
export function CTABox({ title, description, action = { label: "Book a demo", href: "/contact" }, emailSales = true, scene }: Props) {
  return (
    <section className="overflow-x-clip py-12 sm:py-16">
      <Container>
        <Reveal>
          <div className="relative flex flex-col gap-7 rounded-[1.75rem] border border-[#17607f]/20 bg-[#e6f0f4] px-7 pt-12 pb-40 sm:px-12 sm:pt-16 lg:py-16 xl:px-16 lg:min-h-[23.5rem] lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div className="max-w-3xl">
              <h2 className="heading-display text-3xl leading-tight font-bold text-balance text-navy sm:text-4xl lg:text-5xl">{title}</h2>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{description}</p>
            </div>
            <div data-jump className="flex shrink-0 flex-wrap gap-2 sm:gap-6">
              <MagneticButton href={action.href} variant="accent" className={BUTTON}>
                {action.label}
              </MagneticButton>
              {emailSales ? (
                <MagneticButton href="mailto:sales@empayro.com" variant="light" className={BUTTON}>
                  Email sales
                </MagneticButton>
              ) : null}
            </div>
            {scene ? <SceneJumper scene={scene} /> : <ButtonJumper />}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

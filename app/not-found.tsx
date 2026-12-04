import { Container } from "@/components/Section";
import { MagneticButton } from "@/components/Magnetic";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center pt-20">
      <Container>
        <p className="text-[13px] uppercase tracking-[0.2em] text-cobalt">Error 404</p>
        <h1 className="text-mega mt-6 font-semibold">
          Lost in space<span className="text-cobalt">.</span>
        </h1>
        <p className="mt-6 max-w-md text-lg text-ink/60">This page drifted out of orbit. Let&apos;s get you back home.</p>
        <div className="mt-10">
          <MagneticButton href="/">Back home</MagneticButton>
        </div>
      </Container>
    </section>
  );
}

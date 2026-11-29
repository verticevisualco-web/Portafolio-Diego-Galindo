import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";

export default function NotFound() {
  return (
    <section className="container-editorial flex min-h-[70dvh] flex-col justify-center pt-[var(--nav-height)]">
      <p className="eyebrow mb-5 tabular-nums">404</p>
      <h1 className="font-serif text-5xl leading-tight md:text-7xl">{site.labels.notFoundTitle}</h1>
      <div className="mt-10">
        <Button href="/">{site.labels.notFoundCta}</Button>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/config/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_20%_20%,color-mix(in_oklch,var(--brand-from)_35%,transparent),transparent),radial-gradient(50%_40%_at_85%_15%,color-mix(in_oklch,var(--brand-to)_25%,transparent),transparent)]"
      />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-14 lg:py-28">
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            #1 Trusted Top-Up in Bangladesh
          </span>

          <h1 className="mt-5 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Top-Up Lagbe?
            <br />
            <span className="text-gradient-brand">TopUp House</span> e Ache! 💎
          </h1>

          <p className="mx-auto mt-5 max-w-md text-base text-muted-foreground sm:text-lg lg:mx-0">
            Free Fire, PUBG, eFootball &amp; Mobile Legends top-up — instant
            delivery, best price in Bangladesh.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Button
              size="lg"
              render={<Link href="/games" />}
              nativeButton={false}
              className="h-11 gap-2 rounded-xl bg-gradient-brand px-6 text-base text-white glow-brand hover:opacity-90"
            >
              Top-Up Now <ArrowRight className="size-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              render={<Link href="/how-to-order" />}
              nativeButton={false}
              className="h-11 rounded-xl px-6 text-base"
            >
              How it Works
            </Button>
          </div>

          <dl className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-4 lg:justify-start">
            {siteConfig.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-2xl font-bold text-foreground">{stat.value}</dt>
                <dd className="text-xs text-muted-foreground">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none">
          <div className="relative aspect-4/3 overflow-hidden rounded-3xl border border-border/60 bg-card/60 shadow-2xl shadow-black/40 sm:aspect-video lg:aspect-square">
            <Image
              src="/hero_image.avif"
              alt="TopUp House game top-up"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-linear-to-t from-background/50 via-transparent to-transparent"
            />
          </div>
          <span className="absolute -left-3 top-6 hidden size-12 items-center justify-center rounded-2xl border border-border/60 bg-card text-2xl shadow-lg sm:flex">
            🔥
          </span>
          <span className="absolute -right-4 top-1/2 hidden size-14 items-center justify-center rounded-2xl border border-border/60 bg-card text-2xl shadow-lg sm:flex">
            🎯
          </span>
          <span className="absolute -bottom-4 left-8 hidden size-12 items-center justify-center rounded-2xl border border-border/60 bg-card text-2xl shadow-lg sm:flex">
            ⚽
          </span>
        </div>
      </div>
    </section>
  );
}

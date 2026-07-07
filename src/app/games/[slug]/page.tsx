import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { games, getGameBySlug } from "@/lib/data/games";
import { OrderPanel } from "@/components/order-panel";

export function generateStaticParams() {
  return games.map((game) => ({ slug: game.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) return {};
  return {
    title: `${game.name} Top-Up`,
    description: `${game.tagline}. Buy ${game.name} ${game.currencyLabel} at the best price in Bangladesh.`,
  };
}

export default async function GamePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) notFound();

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="flex items-center gap-3 sm:gap-4">
        <div
          className={`relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-linear-to-br text-2xl sm:size-16 sm:text-3xl ${game.gradient}`}
        >
          {game.image ? (
            <Image
              src={game.image}
              alt={game.name}
              fill
              sizes="64px"
              className="object-cover"
            />
          ) : (
            game.emoji
          )}
        </div>
        <div>
          <h1 className="font-heading text-xl font-bold text-foreground sm:text-2xl md:text-3xl">
            {game.name}
          </h1>
          <p className="text-sm text-muted-foreground">{game.tagline}</p>
        </div>
      </div>

      <div className="mt-8 sm:mt-10">
        <OrderPanel game={game} />
      </div>
    </section>
  );
}

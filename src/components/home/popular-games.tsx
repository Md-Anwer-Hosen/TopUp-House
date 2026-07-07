import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { games } from "@/lib/data/games";
import { GameCard } from "@/components/game-card";
import { SectionHeading } from "@/components/section-heading";

export function PopularGames() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Popular Games"
          title="Pick your game, top-up in seconds"
        />
        <Link
          href="/games"
          className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          View all games <ArrowRight className="size-3.5" />
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        {games.map((game) => (
          <GameCard key={game.slug} game={game} />
        ))}
      </div>
    </section>
  );
}

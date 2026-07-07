import type { Metadata } from "next";
import { games } from "@/lib/data/games";
import { GameCard } from "@/components/game-card";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Games",
  description: "Choose your game and top-up instantly at the best price in Bangladesh.",
};

export default function GamesPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <SectionHeading eyebrow="All Games" title="Choose your game" />
      <p className="mt-3 max-w-xl text-sm text-muted-foreground">
        Select a game to see all available packages and instantly top up.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        {games.map((game, index) => (
          <GameCard key={game.slug} game={game} priority={index < 2} />
        ))}
      </div>
    </section>
  );
}

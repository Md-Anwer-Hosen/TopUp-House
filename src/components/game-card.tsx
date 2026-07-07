import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Game } from "@/lib/data/games";
import { startingPrice } from "@/lib/data/games";
import { cn } from "@/lib/utils";

export function GameCard({ game, priority }: { game: Game; priority?: boolean }) {
  return (
    <Link
      href={`/games/${game.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card transition-colors hover:border-primary/50"
    >
      {game.hot && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-gradient-brand px-2.5 py-1 text-[11px] font-semibold text-white">
          HOT 🔥
        </span>
      )}
      <div className="relative aspect-video sm:h-32 sm:aspect-auto overflow-hidden">
        {game.image ? (
          <Image
            src={game.image}
            alt={game.name}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 22vw, 45vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div
            className={cn(
              "flex h-full items-center justify-center bg-linear-to-br text-4xl sm:text-5xl",
              game.gradient,
              "opacity-90"
            )}
          >
            <span className="drop-shadow-sm">{game.emoji}</span>
          </div>
        )}
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-t from-black/60 via-black/0 to-black/0"
        />
        <ArrowUpRight className="absolute right-3 top-3 size-4 text-white/80 opacity-0 transition-opacity group-hover:opacity-100" />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3 sm:p-4">
        <h3 className="font-heading text-sm font-semibold text-foreground sm:text-base">
          {game.name}
        </h3>
        <p className="text-xs text-muted-foreground">{game.currencyLabel}</p>
        <p className="mt-2 text-xs text-muted-foreground sm:text-sm">
          Starting from{" "}
          <span className="font-semibold text-accent">৳{startingPrice(game)}</span>
        </p>
      </div>
    </Link>
  );
}

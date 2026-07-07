"use client";

import { useMemo, useState } from "react";
import { Check, Copy, MessageCircle } from "lucide-react";
import type { Game } from "@/lib/data/games";
import { orderMessage, orderWhatsAppLink } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export function OrderPanel({ game }: { game: Game }) {
  const defaultPackage =
    game.packages.find((p) => p.popular) ?? game.packages[0];
  const [selectedId, setSelectedId] = useState(defaultPackage.id);
  const [playerId, setPlayerId] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [copied, setCopied] = useState(false);

  const selected = game.packages.find((p) => p.id === selectedId) ?? defaultPackage;

  const message = useMemo(() => {
    const base = orderMessage(game, selected);
    return base
      .replace("My Player ID/UID: ", `My Player ID/UID: ${playerId}`)
      .replace("My WhatsApp number: ", `My WhatsApp number: ${whatsappNumber}`);
  }, [game, selected, playerId, whatsappNumber]);

  async function handleOrder() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // clipboard access denied — user can still copy manually from the preview
    }
    window.open(orderWhatsAppLink(), "_blank", "noopener,noreferrer");
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-start">
      <div>
        <h2 className="text-sm font-semibold text-foreground">Select Package</h2>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {game.packages.map((pkg) => (
            <button
              key={pkg.id}
              type="button"
              onClick={() => setSelectedId(pkg.id)}
              className={cn(
                "relative flex flex-col items-start gap-1 rounded-xl border p-4 text-left transition-colors",
                selectedId === pkg.id
                  ? "border-primary bg-primary/10"
                  : "border-border/60 bg-card hover:border-primary/40"
              )}
            >
              {pkg.popular && (
                <span className="absolute -top-2 right-3 rounded-full bg-gradient-brand px-2 py-0.5 text-[10px] font-semibold text-white">
                  Popular
                </span>
              )}
              <span className="text-sm font-semibold text-foreground">
                {pkg.label}
              </span>
              <span className="text-sm font-bold text-accent">৳{pkg.price}</span>
              {selectedId === pkg.id && (
                <Check className="absolute right-3 top-3 size-4 text-primary" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-border/60 bg-card p-5">
        <h2 className="text-sm font-semibold text-foreground">Enter Game ID</h2>
        <div className="mt-4 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="player-id">Player ID / UID</Label>
            <Input
              id="player-id"
              value={playerId}
              onChange={(e) => setPlayerId(e.target.value)}
              placeholder="e.g. 123456789"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="whatsapp-number">Your WhatsApp Number</Label>
            <Input
              id="whatsapp-number"
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              placeholder="e.g. 01XXXXXXXXX"
            />
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between rounded-lg bg-muted px-4 py-3">
          <span className="text-sm text-muted-foreground">Total</span>
          <span className="text-lg font-bold text-foreground">
            ৳{selected.price}
          </span>
        </div>

        <Button
          onClick={handleOrder}
          className="mt-4 h-11 w-full gap-2 rounded-xl bg-gradient-brand text-base text-white glow-brand hover:opacity-90"
        >
          {copied ? (
            <>
              <Copy className="size-4" /> Copied — opening WhatsApp
            </>
          ) : (
            <>
              <MessageCircle className="size-4" /> Order Now via WhatsApp
            </>
          )}
        </Button>
        <p className="mt-3 text-xs text-muted-foreground">
          You&apos;ll join our WhatsApp order group — paste the copied message
          there along with your bKash/Nagad/Rocket payment screenshot.
        </p>
      </div>
    </div>
  );
}

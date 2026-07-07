import Link from "next/link";
import { Gem } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/config/site";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-2 font-semibold tracking-tight", className)}
    >
      <span className="flex size-8 items-center justify-center rounded-lg bg-gradient-brand text-white">
        <Gem className="size-4.5" />
      </span>
      <span className="text-foreground text-lg">
        {siteConfig.nameParts.primary}{" "}
        <span className="text-gradient-brand">{siteConfig.nameParts.accent}</span>
      </span>
    </Link>
  );
}

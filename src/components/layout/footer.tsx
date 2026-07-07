import Link from "next/link";
import { MessageCircle, Mail, MapPin } from "lucide-react";
import { FacebookIcon } from "@/components/icons/facebook-icon";
import { Logo } from "@/components/logo";
import { siteConfig } from "@/lib/config/site";
import { games } from "@/lib/data/games";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60 bg-card/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="max-w-xs text-sm text-muted-foreground">
            {`${siteConfig.tagline} Bangladesh's most trusted game top-up store.`}
          </p>
          <div className="flex items-center gap-3">
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex size-9 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-gradient-brand hover:text-white"
            >
              <FacebookIcon className="size-4" />
            </a>
            <a
              href={siteConfig.social.messenger}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Messenger"
              className="flex size-9 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-gradient-brand hover:text-white"
            >
              <MessageCircle className="size-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground">Games</h3>
          <ul className="mt-4 flex flex-col gap-2.5">
            {games.map((game) => (
              <li key={game.slug}>
                <Link
                  href={`/games/${game.slug}`}
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  {game.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground">Company</h3>
          <ul className="mt-4 flex flex-col gap-2.5">
            {siteConfig.footerLinks.company.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground">Contact</h3>
          <ul className="mt-4 flex flex-col gap-3">
            <li className="flex items-center gap-2 text-sm text-muted-foreground">
              <MessageCircle className="size-4 shrink-0" />
              WhatsApp: {siteConfig.whatsapp.number}
            </li>
            <li className="flex items-center gap-2 text-sm text-muted-foreground">
              <Mail className="size-4 shrink-0" />
              {siteConfig.email}
            </li>
            <li className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="size-4 shrink-0" />
              {siteConfig.location}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 py-6 text-center text-xs text-muted-foreground sm:flex-row sm:justify-between sm:px-6 sm:text-left">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>Not affiliated with any game publisher.</p>
        </div>
      </div>
    </footer>
  );
}

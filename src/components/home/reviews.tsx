"use client";

import { Star } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/lib/config/site";

const reviews = [
  {
    name: "Rakib Hasan",
    location: "Dhaka",
    rating: 5,
    text: "Bhai er service ekdom fast! Free Fire diamond 3 minute e peye gechi. Best price in BD, seriously.",
  },
  {
    name: "Sadia Islam",
    location: "Chattogram",
    rating: 5,
    text: "PUBG UC nilam, bKash e pay korlam, instant delivery. Trusted seller, ekhon regular customer hoye gechi.",
  },
  {
    name: "Tanvir Ahmed",
    location: "Sylhet",
    rating: 5,
    text: "Support team khub helpful. Rate onno derthe onek kom. Mobile Legends diamond niye khub happy!",
  },
  {
    name: "Nusrat Jahan",
    location: "Khulna",
    rating: 4,
    text: "Rate khub reasonable, delivery o fast. Highly recommended for regular top-up.",
  },
];

export function Reviews() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <SectionHeading eyebrow="Reviews" title={`Gamers love ${siteConfig.name}`} />

      <Carousel
        opts={{ align: "start", loop: true }}
        className="mt-8"
      >
        <CarouselContent>
          {reviews.map((review) => (
            <CarouselItem
              key={review.name}
              className="basis-full sm:basis-1/2 lg:basis-1/3"
            >
              <div className="flex h-full flex-col gap-3 rounded-2xl border border-border/60 bg-card p-5">
                <div className="flex gap-0.5 text-accent">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="size-4"
                      fill={i < review.rating ? "currentColor" : "none"}
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="mt-auto flex items-center gap-2.5 pt-2">
                  <span className="flex size-8 items-center justify-center rounded-full bg-gradient-brand text-xs font-semibold text-white">
                    {review.name.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {review.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {review.location}
                    </p>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="mt-6 flex justify-center gap-2 sm:hidden">
          <CarouselPrevious className="static translate-x-0" />
          <CarouselNext className="static translate-x-0" />
        </div>
        <CarouselPrevious className="hidden sm:flex -left-4" />
        <CarouselNext className="hidden sm:flex -right-4" />
      </Carousel>
    </section>
  );
}

import { Hero } from "@/components/home/hero";
import { PopularGames } from "@/components/home/popular-games";
import { WhyUs } from "@/components/home/why-us";
import { HowItWorks } from "@/components/home/how-it-works";
import { Reviews } from "@/components/home/reviews";
import { PaymentMethods } from "@/components/home/payment-methods";

export default function Home() {
  return (
    <>
      <Hero />
      <PopularGames />
      <WhyUs />
      <HowItWorks />
      <Reviews />
      <PaymentMethods />
    </>
  );
}

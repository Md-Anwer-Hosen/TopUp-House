import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, Gamepad2, Wallet, PackageCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/lib/config/site";

export const metadata: Metadata = {
  title: "How to Order",
  description: `Step-by-step guide to top-up your game with ${siteConfig.name}.`,
};

const steps = [
  {
    icon: Gamepad2,
    title: "Choose your game & package",
    description:
      "Go to the Games page, pick your game (Free Fire, PUBG, eFootball or Mobile Legends) and select the diamond/UC package you need.",
  },
  {
    icon: PackageCheck,
    title: "Enter your Player ID & WhatsApp number",
    description:
      "Fill in your in-game Player ID / UID and your WhatsApp number so we can deliver the top-up and contact you if needed.",
  },
  {
    icon: MessageCircle,
    title: "Tap \"Order Now via WhatsApp\"",
    description:
      "Your order details are copied automatically and our WhatsApp order group opens. Paste the message in the group.",
  },
  {
    icon: Wallet,
    title: "Pay & send the screenshot",
    description:
      "Send payment to our bKash / Nagad / Rocket number, then send the payment screenshot in the same WhatsApp message. We verify and deliver within 5–10 minutes.",
  },
];

const faqs = [
  {
    q: "How long does delivery take?",
    a: "Most orders are delivered within 5–10 minutes after we verify your payment screenshot. During peak hours it can take a little longer.",
  },
  {
    q: "Is there a real payment gateway on the site?",
    a: "No. We don't process card or online payments on the website. You pay manually via bKash, Nagad or Rocket and confirm the order by sending a screenshot in our WhatsApp group — this keeps things simple and avoids extra fees for you.",
  },
  {
    q: "What if I entered the wrong Player ID?",
    a: "Message us immediately on WhatsApp before we deliver the order. Once diamonds/UC are sent to a wrong ID, we can't reverse it.",
  },
  {
    q: "Which payment methods do you accept?",
    a: "bKash, Nagad and Rocket — all Personal or Merchant numbers as shared in the WhatsApp group.",
  },
  {
    q: "Do you offer refunds?",
    a: "If we fail to deliver your order, you get a full refund or a replacement top-up. Once diamonds/UC are successfully delivered, refunds aren't possible as it's a digital product.",
  },
];

export default function HowToOrderPage() {
  return (
    <>
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <SectionHeading
          eyebrow="Simple & Fast"
          title="How to Order"
          align="center"
        />
        <p className="mx-auto mt-3 max-w-xl text-center text-sm text-muted-foreground">
          No account, no real payment gateway — just pick a package, pay
          manually, and confirm with a screenshot on WhatsApp.
        </p>

        <ol className="mt-12 flex flex-col gap-6">
          {steps.map((step, index) => (
            <li key={step.title} className="relative flex gap-4">
              <div className="flex flex-col items-center">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-brand text-white">
                  <step.icon className="size-5" />
                </span>
                {index < steps.length - 1 && (
                  <span className="mt-2 w-px flex-1 bg-border/60" />
                )}
              </div>
              <div className="pb-6">
                <h3 className="font-semibold text-foreground">
                  {index + 1}. {step.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-4 flex justify-center">
          <Button
            size="lg"
            render={<Link href="/games" />}
            nativeButton={false}
            className="h-11 rounded-xl bg-gradient-brand px-6 text-base text-white glow-brand hover:opacity-90"
          >
            Start Your Order
          </Button>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
        <Accordion className="mt-8">
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.q} value={index}>
              <AccordionTrigger>{faq.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Still have questions? Message us on{" "}
          <a
            href={`https://wa.me/${siteConfig.whatsapp.number.replace(/[^0-9]/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary hover:underline"
          >
            WhatsApp
          </a>
          .
        </p>
      </section>
    </>
  );
}

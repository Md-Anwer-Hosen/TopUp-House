import { SectionHeading } from "@/components/section-heading";

const steps = [
  {
    number: "01",
    title: "Select Package",
    description: "Choose your game and the diamond / UC package you want.",
  },
  {
    number: "02",
    title: "Enter Game ID",
    description: "Give us your Player ID / UID and WhatsApp number.",
  },
  {
    number: "03",
    title: "Pay & Receive",
    description:
      "Pay via bKash / Nagad / Rocket, send the screenshot in our WhatsApp group, and get your top-up in minutes.",
  },
];

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <SectionHeading eyebrow="Simple & Fast" title="Top-up in 3 easy steps" />

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {steps.map((step) => (
          <div
            key={step.number}
            className="rounded-2xl border border-border/60 bg-card p-6"
          >
            <span className="text-3xl font-bold text-gradient-brand">
              {step.number}
            </span>
            <h3 className="mt-3 font-semibold text-foreground">{step.title}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

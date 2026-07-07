import { siteConfig } from "@/lib/config/site";

export function PaymentMethods() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-border/60 bg-card px-6 py-8 sm:flex-row sm:px-10">
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            100% secure payments
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Pay with the methods you already trust.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {siteConfig.paymentMethods.map((method) => (
            <span
              key={method.name}
              className="rounded-full px-5 py-2 text-sm font-semibold text-white"
              style={{ backgroundColor: method.color }}
            >
              {method.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

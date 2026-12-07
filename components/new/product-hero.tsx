import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SCHEDULE_URL } from "@/lib/site";
import { ArrowRight, Bot, Headphones, ShoppingBag } from "lucide-react";

const FEATURES = [
  { icon: Bot, title: "Personal AI Assistants", subtitle: "Make your expertise easy for assistants to use" },
  { icon: ShoppingBag, title: "Shopping Assistants", subtitle: "Help AI guide customers toward the right choice" },
  { icon: Headphones, title: "Customer Agents", subtitle: "Resolve questions and take action across channels" },
];

export function NewProductHero() {
  return (
    <section className="relative pt-4 sm:pt-6 md:pt-8">
      <div className="container mx-auto px-4">
        <div className="relative overflow-hidden rounded-3xl border bg-gradient-to-b from-primary/10 via-primary/5 to-background px-4 pt-10 pb-0 text-center shadow-sm sm:px-6 md:px-10 md:pt-12">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[520px] bg-primary/10 rounded-full blur-3xl -z-10" />

          <div className="mx-auto mb-5 inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">
            Build for the agentic economy
          </div>
          <h1 className="mx-auto max-w-5xl text-4xl font-display font-bold tracking-tight leading-[1.08] sm:text-5xl lg:text-[3.5rem]">
            Turn your knowledge into an advantage for the age of AI assistants.
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            We help companies create Knowledge Agents and Agentic Commerce systems that serve customers today—and make their products, expertise, and actions ready for personal AI and shopping assistants.
          </p>

          <div className="mx-auto mt-7 grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-3">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="flex min-h-16 items-center gap-3 rounded-2xl border bg-background/80 px-4 py-3 text-left shadow-sm backdrop-blur sm:rounded-full">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold leading-none">{feature.title}</span>
                    <span className="mt-1 block text-xs text-muted-foreground">{feature.subtitle}</span>
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-7 flex justify-center">
            <Link href={SCHEDULE_URL} className="w-full sm:w-auto">
              <Button size="lg" className="h-12 w-full rounded-full px-8 text-base shadow-lg shadow-primary/20 sm:w-auto">
                Book Discovery Call <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>
          <p className="mt-3 text-xs text-muted-foreground sm:text-sm">
            A focused conversation about where AI assistants can create the most value in your customer journey.
          </p>

          <div className="mt-7">
            <p className="mb-3 text-center text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Built for growing B2B companies
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2" aria-label="Knowledge Agents customers">
              {["AI Momentum Partners", "FastBase", "Job Agents"].map((customer) => (
                <span key={customer} className="text-sm font-semibold font-display text-foreground/55 sm:text-base">{customer}</span>
              ))}
            </div>
          </div>

          <div className="relative mt-7 overflow-hidden rounded-t-2xl border border-b-0 bg-background shadow-2xl">
            <img
              src="/screenshot-customer-inbox.png"
              alt="The Knowledge Agents customer inbox: conversations grouped by status, with an AI agent answering a question about authentication and a human takeover option."
              className="block w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

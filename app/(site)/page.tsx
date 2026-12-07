import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CTA } from "@/components/sections/cta";
import { LedgerCard } from "@/components/new/ledger-card";
import { NewProductHero } from "@/components/new/product-hero";
import { TechPartners } from "@/components/funnel/tech-partners";
import { JsonLd, breadcrumbSchema, pageMetadata } from "@/lib/metadata";
import { SCHEDULE_URL } from "@/lib/site";
import { ArrowRight, Bot, Database, MessageSquareText, ShoppingBag, Sparkles, Workflow } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  title: "Knowledge Agents & Agentic Commerce Systems",
  description: "Create Knowledge Agents and Agentic Commerce systems that help your business win as personal AI assistants and shopping assistants reshape how customers discover, decide, and buy.",
  path: "/",
  keywords: ["agentic commerce", "AI shopping assistants", "personal AI assistants", "knowledge agents", "AI customer support platform", "agent-ready business"],
});

const COMMERCE_SYSTEM = [
  { icon: Database, step: "01", title: "Structure what you know", description: "Turn product data, policies, expertise, and customer context into a trusted knowledge layer assistants can understand." },
  { icon: MessageSquareText, step: "02", title: "Guide the decision", description: "Give personal AI and shopping assistants clear answers, useful comparisons, and the context needed to recommend with confidence." },
  { icon: Workflow, step: "03", title: "Enable the next action", description: "Design the path from discovery to conversion—whether that means qualification, configuration, booking, support, or purchase." },
];

const COMMERCE_OUTCOMES = [
  { icon: Bot, title: "Become assistant-ready", description: "Prepare your business for customers who delegate research and decisions to personal AI." },
  { icon: ShoppingBag, title: "Win guided discovery", description: "Help shopping assistants understand who your offer is for, why it is different, and when to recommend it." },
  { icon: Sparkles, title: "Create compounding value", description: "Use every interaction to improve your knowledge, customer experience, and future recommendations." },
];

const STEPS = [
  { idx: "STEP 01", title: "Unify every channel", description: "Email, chat, in-app, Slack Connect, and WhatsApp thread into one inbox with one set of shared automations." },
  { idx: "STEP 02", title: "Load the context layer", description: "Knowledge base, ticket history, CRM stage, billing status, and product usage sync before any reply." },
  { idx: "STEP 03", title: "Resolve, or draft", description: "The agent resolves only when confident; otherwise it writes a complete, cited draft for a human to send." },
  { idx: "STEP 04", title: "Scan for signals", description: "Every conversation is read for churn language, upsell asks, competitor mentions, and feature gaps." },
  { idx: "STEP 05", title: "Attribute to a dollar", description: "Each signal is tied to the account, its ARR, and its renewal date — not just a ticket count." },
  { idx: "STEP 06", title: "Route the same day", description: "Churn → CSM, upsell → AE, feature → product. The right brief lands before the customer escalates." },
];

const SIGNALS = [
  { tag: "● Churn risk", color: "text-destructive", title: "Caught before renewal", description: "Cancellation language and quiet disengagement, flagged with the account's renewal date attached.", route: "CSM" },
  { tag: "● Upsell", color: "text-primary", title: "Expansion, surfaced", description: `Seat requests, plan-limit hits, and "can we add…" asks, attributed to live pipeline value.`, route: "Account Exec" },
  { tag: "● Feature gap", color: "text-amber-600 dark:text-amber-400", title: "Roadmap, from real demand", description: "Feature requests counted and de-duplicated so product hears the loudest asks, not the last one.", route: "Product" },
  { tag: "● Competitor", color: "text-violet-600 dark:text-violet-400", title: "Named before you lose", description: "Competitor mentions and price comparisons pulled out the moment they appear in a thread.", route: "CSM" },
];

const QUOTES = [
  {
    stat: "Answers in seconds",
    quote: "We pointed Knowledge Agents at our help center and it was live before our next standup. Customers get answers in seconds now, and our team finally gets to focus on the conversations that actually need a human.",
    who: "Jimmy B.",
    role: "AI Momentum Partners",
  },
  {
    stat: "Wowed by the self-learning Knowledge Base!",
    quote: "The accuracy is what sold us, answers are grounded in our own docs, so we trust what it tells customers. What was surprising was the ability for the knowledge to improve itself.",
    who: "AJ",
    role: "FastBase",
  },
  {
    stat: "Live Customer Portal",
    quote: "Setup took an afternoon. Customers had immediate access to a portal with answers and escalation options. Hands off to a human with full context is a game changer.",
    who: "Kirk R.",
    role: "Job Agents",
  },
];

const STAT_BAND = [
  { value: "<10s", label: "Average response, day or night" },
  { value: "99.9%", label: "Uptime, always-on" },
  { value: "4.8/5", label: "Answer satisfaction" },
  { value: "<5min", label: "From upload to live agent" },
];

export default function NewHomePage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }])} />

      <NewProductHero />

      {/* AGENTIC COMMERCE */}
      <section className="py-24" id="agentic-commerce">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="lg:sticky lg:top-28">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary">Agentic Commerce</span>
              <h2 className="mt-2 text-3xl font-bold font-display md:text-5xl">The customer journey is gaining a new participant: the customer&apos;s AI.</h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                Personal assistants and shopping assistants are changing how people discover, compare, and choose. We show you how to build the knowledge and action layer that helps your business participate in that journey—and capture more of the value it creates.
              </p>
              <Link href={SCHEDULE_URL} className="mt-8 inline-flex">
                <Button size="lg" className="h-12 px-8 text-base">Book Discovery Call <ArrowRight className="ml-2 h-4 w-4" /></Button>
              </Link>
            </div>

            <div className="overflow-hidden rounded-3xl border bg-muted/30 p-5 shadow-sm sm:p-8">
              <div className="mb-7 flex items-center justify-between gap-4 rounded-2xl border bg-background p-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.16em] text-primary">A new path to value</div>
                  <div className="mt-1 font-display text-lg font-bold">Customer + AI assistant + your business</div>
                </div>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>
              <div className="space-y-4">
                {COMMERCE_SYSTEM.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="group grid grid-cols-[auto_1fr] gap-4 rounded-2xl border bg-background p-5 transition-colors hover:border-primary/40">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" aria-hidden="true" /></div>
                      <div>
                        <div className="text-xs font-mono font-semibold tracking-widest text-primary">STEP {item.step}</div>
                        <h3 className="mt-1 font-bold">{item.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {COMMERCE_OUTCOMES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-2xl border bg-background p-6">
                  <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                  <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Hero */}
      <section className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[600px] bg-primary/5 rounded-full blur-3xl -z-10" />
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">Support → Revenue</span>
            <h2 className="text-4xl sm:text-5xl md:text-[3.4rem] font-display font-bold tracking-tight mt-3 mb-6 leading-[1.08]">
              Every support reply is a <em className="not-italic text-primary">line item</em> on your revenue.
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl">
              One AI-native platform resolves conversations with full account context — then routes the churn, upsell, and product signals inside them to the person who can act, the same day they happen.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Link href={SCHEDULE_URL}>
                <Button size="lg" className="h-12 px-8 text-base w-full sm:w-auto">Book Discovery Call <ArrowRight className="ml-2 w-4 h-4" /></Button>
              </Link>
              <Link href="/revenue-intelligence#roi">
                <Button size="lg" variant="outline" className="h-12 px-8 text-base w-full sm:w-auto">See the ROI math</Button>
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5"><i className="w-1.5 h-1.5 rounded-full bg-primary" /> 14-day free trial, no card</span>
              <span className="flex items-center gap-1.5"><i className="w-1.5 h-1.5 rounded-full bg-primary" /> Unlimited seats on every plan</span>
            </div>
          </div>

          <LedgerCard />
        </div>
      </section>

      {/* STAT BAND */}
      <div className="py-14 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {STAT_BAND.map((s) => (
            <div key={s.label}>
              <div className="text-4xl md:text-5xl font-bold font-display mb-1">{s.value}</div>
              <div className="text-sm opacity-90">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <TechPartners />

      {/* HOW IT WORKS */}
      <section className="py-24 bg-muted/30 border-y">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">How it works</span>
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4 mt-2">From first message to routed revenue signal.</h2>
            <p className="text-muted-foreground text-lg">Six steps, one connected system — no separate tools to stitch together.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {STEPS.map((step) => (
              <div key={step.title} className="p-6 bg-background rounded-xl border">
                <div className="text-xs font-mono font-semibold tracking-widest text-primary mb-3">{step.idx}</div>
                <h3 className="text-base font-bold mb-1.5">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SIGNALS */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">Revenue intelligence</span>
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4 mt-2">Four signals. Four colors. One routing rule each.</h2>
            <p className="text-muted-foreground text-lg">The same semantic palette runs through the inbox, the ledger, and every dashboard — so a glance tells you what needs a human.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SIGNALS.map((s) => (
              <div key={s.title} className="p-6 bg-background rounded-xl border flex flex-col">
                <span className={`text-xs font-bold uppercase tracking-wide mb-3 ${s.color}`}>{s.tag}</span>
                <h3 className="text-base font-bold mb-2">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">{s.description}</p>
                <div className="text-xs text-muted-foreground">routes to <b className="text-foreground">{s.route}</b></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTES */}
      <section className="py-24 bg-muted/30 border-y">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">Customer stories</span>
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4 mt-2">Loved by support, sales, and success teams.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {QUOTES.map((q) => (
              <div key={q.who + q.role} className="p-6 bg-background rounded-xl border flex flex-col">
                <div className="text-sm font-bold text-primary mb-2">{q.stat}</div>
                <div className="text-amber-500 text-sm mb-3">★★★★★</div>
                <p className="text-sm text-foreground/80 leading-relaxed flex-1 mb-4">&ldquo;{q.quote}&rdquo;</p>
                <div className="text-sm"><b>{q.who}</b> <span className="text-muted-foreground">{q.role}</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Build your advantage for the agentic economy."
        subtitle="Let&apos;s identify where Knowledge Agents and Agentic Commerce can create the most value across discovery, buying, support, and growth."
        primaryLabel="Book Discovery Call"
        primaryHref={SCHEDULE_URL}
        secondaryLabel="Explore the platform"
        secondaryHref="/platform"
        bullets={["30-minute working session", "Map your highest-value use cases", "Leave with a practical next step"]}
      />
    </>
  );
}

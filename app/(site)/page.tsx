import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CTA } from "@/components/sections/cta";
import { NewProductHero } from "@/components/new/product-hero";
import { TechPartners } from "@/components/funnel/tech-partners";
import { JsonLd, breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/metadata";
import { SCHEDULE_URL } from "@/lib/site";
import {
  ArrowRight,
  BadgeDollarSign,
  Bot,
  Database,
  Headphones,
  LineChart,
  MessageSquareText,
  Plug,
  Repeat,
  Scale,
  Search,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Target,
  TrendingUp,
  Workflow,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  title: "Knowledge Agents & Agentic Commerce Systems",
  description: "Create Knowledge Agents and Agentic Commerce systems that help your business win as personal AI assistants and shopping assistants reshape how customers discover, decide, and buy.",
  path: "/",
  keywords: ["agentic commerce", "AI shopping assistants", "personal AI assistants", "knowledge agents", "AI customer support platform", "agent-ready business", "assisted conversion"],
});

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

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

const SHIFT = [
  {
    title: "Research is delegated",
    description: "Customers ask an assistant to shortlist options instead of visiting ten websites. If your knowledge is not legible to the assistant, you are not on the shortlist.",
  },
  {
    title: "Comparison is instant",
    description: "Assistants compare price, fit, policies, and availability in one answer. Vague or buried details become a reason to recommend someone else.",
  },
  {
    title: "Action is expected",
    description: "The assistant that finds the answer is asked to finish the job: book it, quote it, order it, or open a ticket. Businesses that expose safe actions capture the sale.",
  },
];

const REVENUE_LEVERS = [
  {
    icon: Search,
    title: "New demand you never saw",
    mechanism: "Assistant-referred discovery",
    description: "When assistants can read and trust your knowledge, you are recommended in conversations that never reached your website or a search results page.",
    metric: "Assistant-referred sessions and leads",
  },
  {
    icon: Target,
    title: "Higher conversion per visit",
    mechanism: "Guided decisions",
    description: "Customers arrive pre-qualified and pre-informed. Fewer abandoned sessions, fewer unanswered questions, more decisions made on the first visit.",
    metric: "Assisted conversion rate",
  },
  {
    icon: ShoppingCart,
    title: "Larger, better-fit orders",
    mechanism: "Configuration and bundling",
    description: "An assistant that understands compatibility, options, and add-ons recommends the complete solution, not the cheapest line item.",
    metric: "Average order value and attach rate",
  },
  {
    icon: Repeat,
    title: "Retention and repeat purchase",
    mechanism: "Post-purchase support and reorder",
    description: "The same knowledge that sells also answers, troubleshoots, and reorders. Customers who get instant answers stay and buy again.",
    metric: "Repeat rate and churn prevented",
  },
  {
    icon: BadgeDollarSign,
    title: "Lower cost to serve",
    mechanism: "Autonomous resolution",
    description: "Routine questions and actions are handled by your agent around the clock, so your team spends its time on conversations that need a human.",
    metric: "Resolution rate and cost per conversation",
  },
  {
    icon: LineChart,
    title: "Revenue signals routed",
    mechanism: "Conversation intelligence",
    description: "Every interaction is scanned for churn risk, upsell asks, feature gaps, and competitor mentions, then routed to the person who can act.",
    metric: "Pipeline surfaced and churn saved",
  },
];

const JOURNEY = [
  {
    stage: "Discover",
    icon: Search,
    customer: "“Find me the right option for my situation.”",
    needs: "A clear statement of who you serve, what you solve, and where you fit. Structured, current, and citable.",
    gain: "You enter the shortlist. The assistant can name you, describe you accurately, and explain why you are relevant.",
  },
  {
    stage: "Compare",
    icon: Scale,
    customer: "“How is this different from the alternatives?”",
    needs: "Specifications, pricing logic, policies, differentiators, and honest trade-offs the assistant can quote.",
    gain: "You win comparisons on substance. Objections are answered before they become reasons to leave.",
  },
  {
    stage: "Decide",
    icon: Target,
    customer: "“Which configuration should I get, and what will it cost?”",
    needs: "Rules for fit, compatibility, eligibility, and quoting that an agent can apply to a specific customer.",
    gain: "The customer reaches a confident, correct decision. Returns, refunds, and support load drop.",
  },
  {
    stage: "Act",
    icon: ShoppingCart,
    customer: "“Go ahead and book it, order it, or set it up.”",
    needs: "Safe, authenticated actions: booking, quoting, checkout, account changes, and ticket creation.",
    gain: "The conversion completes inside the conversation. No hand-off, no abandoned cart.",
  },
  {
    stage: "Return",
    icon: Repeat,
    customer: "“Help me use it, fix it, or get more of it.”",
    needs: "Support knowledge, order status, troubleshooting, and reorder paths available to the same agent.",
    gain: "Loyalty compounds. Every resolved question improves the knowledge that sells the next customer.",
  },
];

const CONVERSION_METRICS = [
  { label: "Answer coverage", description: "Share of real customer questions your knowledge can answer correctly and with a source." },
  { label: "Recommendation readiness", description: "How accurately assistants describe, position, and recommend your offer when asked." },
  { label: "Assisted conversion", description: "Conversions where an agent answered, qualified, or configured before the customer committed." },
  { label: "Action completion", description: "Bookings, quotes, orders, and tickets completed by the agent without a human hand-off." },
  { label: "Time to decision", description: "How quickly a customer moves from first question to a confident choice." },
  { label: "Revenue signals routed", description: "Churn, upsell, and competitor signals caught in conversation and delivered to the right owner." },
];

const OFFERINGS = [
  {
    icon: Headphones,
    title: "Knowledge Agents",
    description: "AI agents trained on your content that answer customer questions, capture leads, and take action across your website, app, and channels, 24/7.",
    href: "/platform",
    cta: "Explore the platform",
  },
  {
    icon: ShoppingBag,
    title: "Agentic Commerce readiness",
    description: "We structure your product, pricing, policy, and expertise so personal AI and shopping assistants can find, trust, and recommend you.",
    href: "/#agentic-commerce",
    cta: "See the system",
  },
  {
    icon: Plug,
    title: "Action and integration layer",
    description: "Booking, quoting, order status, checkout, CRM, and ticketing connected so assistants and agents can finish the job, safely.",
    href: "/features#actions",
    cta: "See actions & integrations",
  },
];

const ENGAGEMENT = [
  { idx: "STEP 01", title: "Discovery call", description: "A 30-minute working session to map where AI assistants already touch your customer journey and where the value is." },
  { idx: "STEP 02", title: "Agent-readiness assessment", description: "We test how assistants describe you today, where your knowledge is missing or wrong, and which actions are worth exposing." },
  { idx: "STEP 03", title: "Build the knowledge and action layer", description: "Structured knowledge, a trained agent, and connected actions, live on your site and ready for assistants." },
  { idx: "STEP 04", title: "Measure and improve", description: "Track assisted conversion, action completion, and revenue signals. Every conversation feeds back into better knowledge." },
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

const FAQS = [
  {
    q: "What is agentic commerce?",
    a: "Agentic commerce is buying and selling where an AI assistant acts on the customer's behalf: researching options, comparing them, making a recommendation, and often completing the purchase or booking. Businesses win by making their knowledge legible to assistants and by exposing safe actions the assistant can take.",
  },
  {
    q: "How does this create revenue?",
    a: "Six ways: assistant-referred demand you would not otherwise see, higher conversion from pre-informed customers, larger and better-fit orders through guided configuration, retention through instant post-purchase support, lower cost to serve through autonomous resolution, and revenue signals routed from conversations to the people who can act on them.",
  },
  {
    q: "Do we need to rebuild our website or product catalog?",
    a: "No. We start from the content, data, and systems you already have, structure them into a knowledge layer assistants can use, and connect the actions that matter. Most teams are live with a Knowledge Agent in days, and assistant-readiness work builds on the same foundation.",
  },
  {
    q: "How do we measure whether it is working?",
    a: "We track answer coverage, recommendation readiness, assisted conversion, action completion, time to decision, and revenue signals routed. Those metrics tie directly to pipeline, order value, retention, and cost to serve.",
  },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function HomePage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema([{ name: "Home", path: "/" }]), faqSchema(FAQS)]} />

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

      {/* THE SHIFT */}
      <section className="py-24 bg-muted/30 border-y">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">Why now</span>
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4 mt-2">What changes when the customer brings an AI.</h2>
            <p className="text-muted-foreground text-lg">The assistant does the reading, the comparing, and increasingly the buying. Three things change for every business that sells.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SHIFT.map((item, i) => (
              <div key={item.title} className="p-7 bg-background rounded-2xl border">
                <div className="text-xs font-mono font-semibold tracking-widest text-primary mb-3">0{i + 1}</div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVENUE VALUE */}
      <section className="py-24" id="revenue-value">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">Revenue value</span>
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4 mt-2">Six places the revenue comes from.</h2>
            <p className="text-muted-foreground text-lg">An assistant-ready business earns in the conversation, not just on the page. Each lever has a mechanism and a number you can watch.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {REVENUE_LEVERS.map((lever) => {
              const Icon = lever.icon;
              return (
                <div key={lever.title} className="p-6 rounded-2xl border bg-background flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{lever.mechanism}</span>
                  </div>
                  <h3 className="text-lg font-bold mb-2">{lever.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1">{lever.description}</p>
                  <div className="mt-5 pt-4 border-t text-xs text-muted-foreground">
                    Measured by <b className="text-foreground">{lever.metric}</b>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 rounded-3xl border bg-primary text-primary-foreground p-8 md:p-10 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] opacity-90"><TrendingUp className="h-4 w-4" aria-hidden="true" /> The compounding effect</div>
              <h3 className="mt-3 text-2xl md:text-3xl font-bold font-display">One knowledge layer. Every lever at once.</h3>
              <p className="mt-4 text-base md:text-lg opacity-90 leading-relaxed">
                The knowledge that gets you recommended is the same knowledge that answers the pre-sale question, configures the order, resolves the support ticket, and flags the upsell. Build it once, and every conversation makes it better.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
              <Link href={SCHEDULE_URL} className="w-full">
                <Button size="lg" className="h-12 w-full px-8 text-base bg-background text-foreground hover:bg-background/90">Book Discovery Call <ArrowRight className="ml-2 h-4 w-4" /></Button>
              </Link>
              <Link href="/revenue-intelligence#roi" className="w-full">
                <Button size="lg" variant="outline" className="h-12 w-full px-8 text-base border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">See the ROI math</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CUSTOMER CONVERSION VALUE */}
      <section className="py-24 bg-muted/30 border-y" id="conversion-value">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">Customer conversion value</span>
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4 mt-2">Five stages. What the assistant needs, and what you gain.</h2>
            <p className="text-muted-foreground text-lg">Conversion no longer happens only on your site. It happens wherever the customer&apos;s assistant is deciding. Here is how to win at each stage.</p>
          </div>

          <div className="space-y-4">
            {JOURNEY.map((stage, i) => {
              const Icon = stage.icon;
              return (
                <div key={stage.stage} className="grid grid-cols-1 lg:grid-cols-[220px_1fr_1fr] gap-5 lg:gap-8 rounded-2xl border bg-background p-6">
                  <div className="flex items-start gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                    <div>
                      <div className="text-xs font-mono font-semibold tracking-widest text-primary">STAGE 0{i + 1}</div>
                      <h3 className="text-lg font-bold mt-0.5">{stage.stage}</h3>
                      <p className="text-sm text-muted-foreground italic mt-1">{stage.customer}</p>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">What the assistant needs</div>
                    <p className="text-sm leading-relaxed">{stage.needs}</p>
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-primary mb-1.5">What you gain</div>
                    <p className="text-sm leading-relaxed">{stage.gain}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-14">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <h3 className="text-2xl font-bold font-display">The conversion metrics we build around</h3>
              <p className="text-muted-foreground mt-2">Each one maps to a stage above, so you can see where value is created and where it leaks.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CONVERSION_METRICS.map((m) => (
                <div key={m.label} className="rounded-xl border bg-background p-5">
                  <div className="font-bold text-sm">{m.label}</div>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{m.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE BUILD */}
      <section className="py-24" id="what-we-build">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">What we build</span>
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4 mt-2">Three offerings, one foundation.</h2>
            <p className="text-muted-foreground text-lg">Start with the piece that creates value fastest. Each one strengthens the others.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {OFFERINGS.map((o) => {
              const Icon = o.icon;
              return (
                <div key={o.title} className="p-7 rounded-2xl border bg-background flex flex-col">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-5"><Icon className="h-6 w-6" aria-hidden="true" /></span>
                  <h3 className="text-xl font-bold mb-2">{o.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1">{o.description}</p>
                  <Link href={o.href} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                    {o.cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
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

      {/* HOW WE WORK */}
      <section className="py-24 bg-muted/30 border-y" id="how-we-work">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">How we work</span>
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4 mt-2">From discovery call to measured revenue.</h2>
            <p className="text-muted-foreground text-lg">A practical path that starts with where you are and shows value early.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ENGAGEMENT.map((step) => (
              <div key={step.title} className="p-6 bg-background rounded-xl border">
                <div className="text-xs font-mono font-semibold tracking-widest text-primary mb-3">{step.idx}</div>
                <h3 className="text-base font-bold mb-1.5">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTES */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">Customer stories</span>
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4 mt-2">Teams already putting their knowledge to work.</h2>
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

      {/* SUPPORT → REVENUE TEASER */}
      <section className="py-20 bg-muted/30 border-y">
        <div className="container mx-auto px-4">
          <div className="rounded-3xl border bg-background p-8 md:p-10 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 items-center">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-primary">Already running support?</span>
              <h2 className="text-2xl md:text-3xl font-bold font-display mt-2">Every support reply is a line item on your revenue.</h2>
              <p className="text-muted-foreground mt-3 max-w-2xl leading-relaxed">
                Our AI-native support platform resolves conversations with full account context, then routes the churn, upsell, and competitor signals inside them to the person who can act, the same day.
              </p>
            </div>
            <Link href="/support-to-revenue" className="shrink-0">
              <Button size="lg" variant="outline" className="h-12 px-8 text-base w-full lg:w-auto">See Support → Revenue <ArrowRight className="ml-2 h-4 w-4" /></Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">Questions</span>
            <h2 className="text-3xl md:text-4xl font-bold font-display mt-2">Agentic commerce, answered.</h2>
          </div>
          <div className="divide-y rounded-2xl border bg-background">
            {FAQS.map((f) => (
              <details key={f.q} className="group p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                  {f.q}
                  <span className="text-primary transition-transform group-open:rotate-90"><ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Build your advantage for the agentic economy."
        subtitle="Let's identify where Knowledge Agents and Agentic Commerce can create the most value across discovery, buying, support, and growth."
        primaryLabel="Book Discovery Call"
        primaryHref={SCHEDULE_URL}
        secondaryLabel="Explore the platform"
        secondaryHref="/platform"
        bullets={["30-minute working session", "Map your highest-value use cases", "Leave with a practical next step"]}
      />
    </>
  );
}

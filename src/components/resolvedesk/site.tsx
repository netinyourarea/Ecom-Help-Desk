import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Check,
  Phone,
  Store,
  ShoppingBag,
  Globe,
  CalendarDays,
  Clock,
  ShieldCheck,
  KeyRound,
  Headphones,
  Menu,
  MessageSquareText,
  PackageSearch,
  Receipt,
  RotateCcw,
  Truck,
  UserRound,
  MapPinned,
  Repeat,
  Home,
  Wallet,
  X,
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { buildSupportMessage, getReturnDeadlineSummary, preferredOutcomes, shoppingIssues } from "@/lib/resolvedesk-tools";
import logoImage from "@/assets/ecom-help-desk-logo.png";
import heroPhoto from "@/assets/ehd-hero.jpg";
import orderPhoto from "@/assets/ehd-call.jpg";
import parcelPhoto from "@/assets/ehd-parcel.jpg";
import deliveryPhoto from "@/assets/ehd-door.jpg";

const phoneLabel = "(855) 202-5091";
const phoneHref = "tel:+18552025091";

const links = [
  { href: "/#issues", label: "Common issues" },
  { href: "/#coverage", label: "Coverage" },
  { href: "/#tools", label: "Free tools" },
  { href: "/#ready", label: "Before you call" },
  { href: "/#why", label: "Why us" },
  { href: "/#faqs", label: "FAQs" },
];

export function Brand() {
  return (
    <Link aria-label="Ecom Help Desk home" to="/" className="hd-brand">
      <img alt="Ecom Help Desk" className="hd-brand-logo" height={316} src={logoImage} width={2019} />
    </Link>
  );
}

function CallButton({ label = "Call Ecom Help Desk", ink = false }: { label?: string; ink?: boolean }) {
  return (
    <a className={`hd-btn ${ink ? "hd-btn-ink" : ""}`} href={phoneHref}>
      {label} <ArrowUpRight aria-hidden="true" />
    </a>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  return (
    <header className="hd-header">
      <div className="hd-wrap hd-header-in">
        <Brand />
        <nav aria-label="Main navigation" className={`hd-nav ${open ? "hd-nav-open" : ""}`}>
          {links.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>
          ))}
        </nav>
        <span className="hd-header-call"><a aria-label={`Call ${phoneLabel}`} className="hd-btn hd-btn-small" href={phoneHref}><Phone aria-hidden="true" /> <span className="hd-call-num">{phoneLabel}</span></a></span>
        <button aria-expanded={open} aria-label={open ? "Close navigation" : "Open navigation"} className="hd-menu-toggle" onClick={() => setOpen((v) => !v)} type="button">
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="hd-footer">
      <div className="hd-wrap">
        <div className="hd-footer-grid">
          <div>
            <Brand />
            <p>Independent help for when an online order goes sideways.</p>
          </div>
          <div className="hd-footer-col">
            <h2>On this site</h2>
            <a href="/#issues">Common issues</a>
            <a href="/#ready">Before you call</a>
            <a href="/#faqs">FAQs</a>
          </div>
          <div className="hd-footer-col">
            <h2>Fine print</h2>
            <Link to="/about">About Us</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-of-service">Terms and Conditions</Link>
            <Link to="/disclaimer">Disclaimer</Link>
          </div>
          <div className="hd-footer-col">
            <h2>Talk to a person</h2>
            <a href={phoneHref}>{phoneLabel}</a>
            <Link to="/contact">Contact Us</Link>
          </div>
        </div>
        <p className="hd-footer-note">
          Ecom Help Desk is an independent assistance and informational service. We are not a retailer, marketplace, payment processor, or delivery company. We cannot guarantee refunds, replacements, deliveries, or outcomes.
        </p>
        <address className="hd-footer-address">
          <strong>Speed Sphere LLC</strong><br />
          33983 US-50<br />
          Londonderry, OH 45647<br />
          United States
        </address>
        <div className="hd-footer-bottom">© 2026 Speed Sphere LLC. All rights reserved. Ecom Help Desk is operated by Speed Sphere LLC.</div>
      </div>
    </footer>
  );
}

function HeroSection() {
  return (
    <section className="hd-hero">
      <img alt="A smiling support agent wearing a headset at her desk" className="hd-hero-img" fetchPriority="high" height={1152} src={heroPhoto} width={1536} />
      <div aria-hidden="true" className="hd-hero-shade" />
      <div className="hd-wrap hd-hero-in">
        <h1>Shopping problem? Get a clear next step.</h1>
        <p className="hd-hero-sub">
          Missing parcel, stuck refund, double charge, or locked out of your store account? Ecom Help Desk is an independent phone desk. We talk it through with you, explain your options, and help you get ready to contact the store.
        </p>
        <div className="hd-hero-actions">
          <CallButton />
          <a className="hd-hero-phone" href={phoneHref}>{phoneLabel}</a>
          <a className="hd-link" href="#issues">What are you dealing with <ArrowRight aria-hidden="true" /></a>
        </div>
        <ul className="hd-hero-points">
          <li><Check aria-hidden="true" /> Talk to a real person, not a chatbot</li>
          <li><Check aria-hidden="true" /> Missing parcels, refunds, returns, billing and delivery problems</li>
          <li><Check aria-hidden="true" /> Any store or marketplace, any order</li>
          <li><Check aria-hidden="true" /> We never ask for passwords or card numbers</li>
        </ul>
        <aside className="hd-hero-card">
          <b>Before you call</b>
          Keep your order number and dates nearby. <a href="#ready">See the checklist</a>
        </aside>
      </div>
    </section>
  );
}

function TrustBar() {
  const items = [
    { icon: ShieldCheck, title: "Independent", copy: "We are not the store, the carrier, or your bank." },
    { icon: KeyRound, title: "No account access", copy: "We never ask for passwords or verification codes." },
    { icon: Headphones, title: "Talk to a person", copy: "No chatbot loop. One call to sort out your next step." },
  ];
  return (
    <div className="hd-trust">
      <div className="hd-wrap hd-trust-in">
        {items.map(({ icon: Icon, title, copy }) => (
          <div className="hd-trust-item" key={title}><Icon aria-hidden="true" /><div><b>{title}</b><span>{copy}</span></div></div>
        ))}
      </div>
    </div>
  );
}

function StatsStrip() {
  const stats = [
    ["Any store", "Marketplaces and shops"],
    ["Real people", "No bots, no ticket queue"],
    ["Independent", "Not the store or carrier"],
    ["Free tools", "No sign-up needed"],
  ];
  return (
    <div className="hd-stats">
      <div className="hd-wrap hd-stats-in">
        {stats.map(([t, d]) => <div key={t}><b>{t}</b><span>{d}</span></div>)}
      </div>
    </div>
  );
}

const coverage = [
  { icon: Store, title: "Large marketplaces", copy: "Tracking, returns, refunds and missing-item questions on big online marketplaces." },
  { icon: ShoppingBag, title: "Independent stores", copy: "Small shops and direct brands: checkout, shipping and exchange questions." },
  { icon: Boxes, title: "Grocery and essentials", copy: "Missing items, substitutions, delivery windows and charges." },
  { icon: Globe, title: "Apps and subscriptions", copy: "Renewals, cancellations, double billing and access problems." },
];

function CoverageSection() {
  return (
    <section className="hd-section" id="coverage">
      <div className="hd-wrap">
        <h2 className="hd-h2">One number for everywhere you shop.</h2>
        <p className="hd-lede">Marketplaces, independent stores, apps and subscriptions. If you bought it online, we can help you work out your next step.</p>
        <div className="hd-coverage-grid">
          {coverage.map(({ icon: Icon, title, copy }) => (
            <article className="hd-coverage-card" key={title}>
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function todayIso() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function addDays(iso: string, days: number) {
  const [y = 0, m = 1, d = 1] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + days));
}

const fmt = (d: Date) => d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

function DatePlanner() {
  const [start, setStart] = useState(todayIso());
  const [days, setDays] = useState(30);
  const valid = /^\d{4}-\d{2}-\d{2}$/.test(start);
  const deadline = valid ? addDays(start, days).toISOString().slice(0, 10) : "";
  const summary = valid ? getReturnDeadlineSummary(deadline, todayIso()) : null;
  return (
    <article className="hd-tool">
      <CalendarDays aria-hidden="true" className="hd-ready-icon" />
      <h3>Return and refund date planner</h3>
      <p className="hd-tool-intro">Enter the date and the store's stated window to see the date to watch. It's only a planning aid.</p>
      <div className="hd-fields">
        <label className="hd-field"><span>Order or delivery date</span><input onChange={(e) => setStart(e.target.value)} type="date" value={start} /></label>
        <label className="hd-field"><span>Window (days)</span>
          <select onChange={(e) => setDays(Number(e.target.value))} value={days}>
            {[7, 14, 30, 45, 60, 90].map((n) => <option key={n} value={n}>{n} days</option>)}
          </select>
        </label>
      </div>
      {summary && (
        <div aria-live="polite" className={`hd-result ${summary.isPassed ? "hd-result-past" : ""}`}>
          <small>Date to watch</small>
          <strong>{fmt(addDays(start, days))}</strong>
          <span>
            {summary.isToday ? "That's today. Contact the store now." : summary.isPassed ? `This date passed ${Math.abs(summary.daysRemaining)} day(s) ago. Check the store's policy or call us.` : `${summary.daysRemaining} day(s) from today.`}
          </span>
        </div>
      )}
      <p className="hd-fine">Always confirm the actual window with the store.</p>
    </article>
  );
}

function MessageBuilder() {
  const [issue, setIssue] = useState<string>(shoppingIssues[0]);
  const [outcome, setOutcome] = useState<string>(preferredOutcomes[0]);
  const [order, setOrder] = useState("");
  const [details, setDetails] = useState("");
  const [copied, setCopied] = useState(false);
  const draft = buildSupportMessage(issue, details, order, outcome);
  const copy = async () => {
    try { await navigator.clipboard.writeText(draft); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { setCopied(false); }
  };
  return (
    <article className="hd-tool">
      <MessageSquareText aria-hidden="true" className="hd-ready-icon" />
      <h3>Message builder</h3>
      <p className="hd-tool-intro">Draft a short, polite message to send the store. It stays in your browser.</p>
      <div className="hd-fields">
        <label className="hd-field"><span>Issue</span><select onChange={(e) => setIssue(e.target.value)} value={issue}>{shoppingIssues.map((i) => <option key={i}>{i}</option>)}</select></label>
        <label className="hd-field"><span>What you'd like</span><select onChange={(e) => setOutcome(e.target.value)} value={outcome}>{preferredOutcomes.map((i) => <option key={i}>{i}</option>)}</select></label>
        <label className="hd-field"><span>Order number</span><input onChange={(e) => setOrder(e.target.value)} placeholder="e.g. 123-4567890" type="text" value={order} /></label>
        <label className="hd-field"><span>What happened</span><input onChange={(e) => setDetails(e.target.value)} placeholder="Short description" type="text" value={details} /></label>
      </div>
      <label className="hd-field hd-draft"><span>Your draft</span><textarea readOnly rows={7} value={draft} /></label>
      <div className="hd-actions"><button className="hd-btn hd-btn-ink hd-btn-small" onClick={copy} type="button">{copied ? "Copied" : "Copy message"}</button></div>
    </article>
  );
}

function ToolsSection() {
  return (
    <section className="hd-section hd-tools" id="tools">
      <div className="hd-wrap">
        <h2 className="hd-h2">Try it yourself first.</h2>
        <p className="hd-lede">No sign-up and nothing leaves your browser. Still stuck after that? Call us.</p>
        <div className="hd-tools-grid">
          <DatePlanner />
          <MessageBuilder />
        </div>
      </div>
    </section>
  );
}

const problems = [
  {
    id: "missing",
    tab: "Order not received",
    icon: PackageSearch,
    title: "Your order never showed up",
    intro: "You have a confirmation email, but nothing has arrived. Start by showing the order was placed, paid for, and sent to the right address.",
    gather: ["Order number and confirmation email", "Tracking number, if you were given one", "The delivery address on the order", "The delivery date you were promised"],
    ask: ["Which address was the parcel sent to?", "What was the last carrier scan?", "Can you trace it, resend it, or refund it?"],
  },
  {
    id: "tracking",
    tab: "Delivery and tracking",
    icon: Truck,
    title: "Tracking is stuck or confusing",
    intro: "Status labels can be vague. Work out whether the parcel is still moving, and who is responsible for the next update.",
    gather: ["Screenshots of the tracking page with dates", "The carrier's name", "Any delay notice you were sent"],
    ask: ["What does this status mean?", "When is the new delivery estimate?", "Can I cancel if it misses that date?"],
  },
  {
    id: "returns",
    tab: "Returns and refunds",
    icon: RotateCcw,
    title: "A return or refund isn't moving",
    intro: "Returns and refunds happen in stages. Find out which stage you're waiting on before you follow up.",
    gather: ["The store's return policy", "Proof of postage or a drop-off receipt", "Dates of the order, delivery, and return", "Any refund confirmation email"],
    ask: ["Has the return been received?", "Has the refund been issued, and when?", "How long should my bank or card take?"],
  },
  {
    id: "payment",
    tab: "Payment questions",
    icon: Receipt,
    title: "A charge doesn't look right",
    intro: "Charged twice, charged the wrong amount, or no receipt? Compare what you were billed with what you agreed to pay.",
    gather: ["The charge on your statement, with date and amount", "Order confirmation showing the total", "Any receipt or invoice emails"],
    ask: ["Which order does this charge belong to?", "Is it a hold or a final charge?", "Can you correct or reverse it?"],
  },
  {
    id: "damaged",
    tab: "Damaged or incorrect item",
    icon: Boxes,
    title: "What arrived isn't what you ordered",
    intro: "Photos taken straight away do the most work. Keep the box and packing until it's settled.",
    gather: ["Photos of the item, the label, and the packaging", "The listing you ordered from", "Your invoice or packing slip"],
    ask: ["Do I need to send it back?", "Will you replace it or refund it?", "Who covers return postage?"],
  },
  {
    id: "account",
    tab: "Account access",
    icon: UserRound,
    title: "You can't get into your shopping account",
    intro: "Only the store can restore access. We can help you prepare, but we never need your password and you should never share it.",
    gather: ["The email address the account was made with", "Any error message you see, word for word", "Recent order numbers to prove it's yours"],
    ask: ["What is the official way to recover this account?", "Can you verify me another way?", "Is there a problem on my account?"],
  },
  {
    id: "delivered",
    tab: "Marked delivered, not here",
    icon: MapPinned,
    title: "Tracking says delivered, but it isn't there",
    intro: "Before you raise it, check the usual places, then collect the delivery details that show where it was left.",
    gather: ["The delivery time and any photo from the carrier", "Notes from neighbors or building staff", "The address shown on the tracking page"],
    ask: ["Where exactly was it left?", "Can the carrier confirm the location?", "Will you reship or refund if it can't be found?"],
  },
  {
    id: "subscription",
    tab: "Subscriptions and renewals",
    icon: Repeat,
    title: "A subscription charged you when it shouldn't have",
    intro: "Surprise renewals, free trials that turned into paid plans, and cancellations that didn't stick are common. Pin down what you signed up for and when.",
    gather: ["The sign-up or trial confirmation email", "Statement lines showing each charge", "Any cancellation confirmation or screenshot"],
    ask: ["When did this plan start and renew?", "Was my cancellation received, and when?", "Can the recent charge be refunded?"],
  },
  {
    id: "address",
    tab: "Wrong address or reroute",
    icon: Home,
    title: "It's heading to the wrong address",
    intro: "Typos, old saved addresses, and moves happen. The sooner the store and carrier know, the more options there usually are.",
    gather: ["The address on the order and the one you wanted", "Order number and tracking number", "Time of the order, since some stores only edit early"],
    ask: ["Can the address still be changed?", "Can the carrier hold or redirect it?", "What happens if it is returned to the sender?"],
  },
  {
    id: "wrongrefund",
    tab: "Refund went the wrong way",
    icon: Wallet,
    title: "The refund isn't what you expected",
    intro: "Store credit instead of money back, a partial amount, or a different card. Compare what you were promised with what you received.",
    gather: ["The refund confirmation and amount", "The return policy at time of purchase", "Your original payment method"],
    ask: ["Why was this amount or method used?", "Can the difference be refunded to my original payment method?", "When will it appear?"],
  },
] as const;

const issueCards = [
  { icon: PackageSearch, title: "Order not received", copy: "Marked delivered but nothing arrived, stuck in transit, or no tracking update for days? We help you trace the facts and plan your request.", tab: "missing" },
  { icon: RotateCcw, title: "Refund and return requests", copy: "Wrong item, not as described, or you simply changed your mind? We walk through the return steps and how to chase the refund.", tab: "returns" },
  { icon: Receipt, title: "Payment and billing", copy: "Charged twice, wrong amount, or a charge you don't recognize? We help you line up the charges, order by order.", tab: "payment" },
  { icon: UserRound, title: "Account and login trouble", copy: "Locked out or access suspended? We help you prepare for the store's official recovery process. We never need your password.", tab: "account" },
  { icon: Truck, title: "Delivery and tracking", copy: "Tracking frozen, address wrong, or delivery rescheduled again? We help you work out who to ask and what to say.", tab: "tracking" },
  { icon: Boxes, title: "Damaged or wrong item", copy: "Arrived broken or not what you ordered? We help you document it and ask for a replacement or refund.", tab: "damaged" },
] as const;

function IssueGrid() {
  return (
    <section className="hd-section hd-issues" id="issues">
      <div className="hd-wrap">
        <h2 className="hd-h2">Any shopping issue. One call.</h2>
        <p className="hd-lede">Missing, broken, late, charged twice, or locked out? Tell us what happened and we'll talk through your next step.</p>
        <div className="hd-issue-grid">
          {issueCards.map(({ icon: Icon, title, copy }) => (
            <article className="hd-issue-card" key={title}>
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
              <p>{copy}</p>
              <a className="hd-issue-call" href={phoneHref}><Phone aria-hidden="true" /> {phoneLabel}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProblemFinder() {
  const [active, setActive] = useState<(typeof problems)[number]["id"]>("missing");
  const current = problems.find((p) => p.id === active) ?? problems[0];

  return (
    <section className="hd-section" id="problems">
      <div className="hd-wrap">
        <h2 className="hd-h2">Not sure where to start? Pick your situation.</h2>
        <p className="hd-lede">See what to collect and what to ask before you pick up the phone.</p>
        <div className="hd-finder">
          <div aria-label="Shopping problems" className="hd-finder-tabs" role="tablist">
            {problems.map((p) => {
              const Icon = p.icon;
              return (
                <button aria-controls="finder-panel" aria-selected={p.id === active} className="hd-finder-tab" id={`tab-${p.id}`} key={p.id} onClick={() => setActive(p.id)} role="tab" type="button">
                  <Icon aria-hidden="true" /> {p.tab}
                </button>
              );
            })}
          </div>
          <div aria-labelledby={`tab-${current.id}`} className="hd-finder-panel" id="finder-panel" role="tabpanel">
            <h3>{current.title}</h3>
            <p>{current.intro}</p>
            <div className="hd-finder-cols">
              <div><h4>Gather these</h4><ul>{current.gather.map((g) => <li key={g}>{g}</li>)}</ul></div>
              <div className="hd-asks"><h4>Ask the store</h4><ul>{current.ask.map((g) => <li key={g}>{g}</li>)}</ul></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const readyItems = [
  { icon: Receipt, title: "Order details", items: ["Order number", "Date you ordered", "Store name and website", "How you paid"] },
  { icon: Truck, title: "Delivery details", items: ["Tracking number", "Promised delivery date", "Delivery address used", "Last tracking update"] },
  { icon: Boxes, title: "Proof and history", items: ["Photos of the item or box", "Emails from the store", "Return receipt, if any", "Dates you contacted them"] },
];

function ReadySection() {
  return (
    <section className="hd-section hd-tools" id="ready">
      <div className="hd-wrap">
        <h2 className="hd-h2">Have this ready when you call.</h2>
        <p className="hd-lede">You don't need everything, and you can still call if something is missing. The more you have, the faster we can help you sort out your next step.</p>
        <div className="hd-ready-grid">
          {readyItems.map(({ icon: Icon, title, items }) => (
            <article className="hd-tool" key={title}>
              <Icon aria-hidden="true" className="hd-ready-icon" />
              <h3>{title}</h3>
              <ul className="hd-ready-list">{items.map((t) => <li key={t}>{t}</li>)}</ul>
            </article>
          ))}
        </div>
        <div className="hd-ready-cta"><CallButton /></div>
      </div>
    </section>
  );
}

const benefits = [
  ["Real people, plain answers", "No scripts and no bots. We explain how returns, refunds, and deliveries usually work, without jargon."],
  ["Any store, any order", "Marketplaces, independent shops, grocery, apps and subscriptions. One number covers them."],
  ["Refunds and returns, prepared properly", "We help you get the dates, photos, and wording in order so your request is clear."],
  ["Clear and upfront", "We tell you what we can and can't do before you act. Independent, and never the store, carrier, or bank."],
];

function WhySection() {
  return (
    <section className="hd-section" id="why">
      <div className="hd-wrap">
        <h2 className="hd-h2">Why people call Ecom Help Desk.</h2>
        <p className="hd-lede">Store chat bots and endless hold queues waste your time. We help you see the whole picture and decide the next step.</p>
        <div className="hd-why-grid">
          {benefits.map(([t, d]) => <div className="hd-why-item" key={t}><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </div>
    </section>
  );
}

const canDo = [
  ["Explain how returns and refunds usually work", "So the store's answers make sense."],
  ["Help you collect the right proof", "Order numbers, tracking, photos, dates."],
  ["Prepare your questions", "So you ask once and get a clear answer."],
  ["Plan your follow-up", "Which dates to watch and when to escalate to the carrier or your card provider."],
];
const cannotDo = [
  ["Issue a refund or replacement", "Only the store or payment provider can."],
  ["Log in to your accounts", "Never share a password or verification code with anyone."],
  ["Promise a result", "Outcomes depend on the store's policy and your rights."],
  ["Contact the store for you", "You make the request. We help you make it a good one."],
];

function ScopeSection() {
  return (
    <section className="hd-section hd-scope" id="scope">
      <div className="hd-wrap hd-scope-grid">
        <figure className="hd-scope-photo">
          <img alt="A woman checking a delivered parcel with her phone" className="hd-photo" height={1024} loading="lazy" src={parcelPhoto} width={1536} />
          <figcaption>Photos and receipts first. The rest follows.</figcaption>
        </figure>
        <div>
          <h2 className="hd-h2">What we do, and what we don't.</h2>
          <p className="hd-lede">We are independent. We are not the store, the carrier, or your bank.</p>
          <div className="hd-scope-cols">
            <div className="yes">
              <h3><Check aria-hidden="true" /> We can</h3>
              <ul>{canDo.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ul>
            </div>
            <div className="no">
              <h3><X aria-hidden="true" /> We can't</h3>
              <ul>{cannotDo.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StepsSection() {
  return (
    <section className="hd-steps">
      <div className="hd-steps-grid">
        <div className="hd-steps-photo"><img alt="A customer on the phone about an order, with a laptop and notebook open" className="hd-photo" height={1152} loading="lazy" src={orderPhoto} width={1536} /></div>
        <div className="hd-steps-copy">
          <h2 className="hd-h2">Help in 3 simple steps.</h2>
          <ol className="hd-steps-list">
            <li><h3>Call us and explain once</h3><p>Describe the order, what went wrong, and what you have already tried. A person listens.</p></li>
            <li><h3>Understand your options</h3><p>We explain how these cases usually work, which details matter, and what to ask the store for.</p></li>
            <li><h3>Leave with a plan</h3><p>You contact the retailer, carrier, or payment provider with a clear request and a checklist of what to send.</p></li>
          </ol>
        </div>
      </div>
    </section>
  );
}

const faqs = [
  ["Are you the store's official support line?", "No. Ecom Help Desk is independent and has no affiliation with any retailer or marketplace. We can't speak for them or see their records."],
  ["My parcel says delivered but I don't have it. What should I do?", "Check around the property and with neighbors first, then call us. We'll help you collect the delivery details and plan how to raise it with the store and carrier."],
  ["How long does an online refund take?", "It varies. Stores often take several business days to process a return, and your bank or card provider can take longer after that. We can help you work out which stage you're waiting on."],
  ["How do I return something I bought online?", "Start with the store's return policy and its return instructions. Call us and we'll help you check the window, gather proof, and prepare what to ask for."],
  ["I was charged twice. Can you help?", "We can help you compare the charges with your order confirmations, note whether one is a pending hold, and prepare your request. Only the store or your payment provider can reverse a charge."],
  ["I'm locked out of my store account. Can you help?", "We can help you prepare for the store's official recovery process. We can't log in for you and we never need your password."],
  ["Can you refund my order or send a replacement?", "No. Only the retailer or your payment provider can do that. We help you understand the process and prepare what to say."],
  ["Will I definitely get my money back?", "We can't promise that. The result depends on the store's policy, how and when you bought, and the consumer rights where you live."],
  ["The item arrived damaged or wrong. Can you help?", "We'll walk you through documenting it and deciding whether to ask for a return, a replacement, or a refund."],
  ["Will you ask for my password or card number?", "Never. Don't share passwords, verification codes, or full card details with anyone who contacts you about an order."],
  ["Do you work for any shopping companies?", "No, and we never pose as one. We only work for the person calling."],
  ["How do I get started?", "Call (855) 202-5091 and tell us what happened. Keep your order number and dates close by."],
] as const;

function FaqSection() {
  return (
    <section className="hd-section" id="faqs">
      <div className="hd-wrap hd-faq-grid">
        <div>
          <h2 className="hd-h2">Common questions.</h2>
          <p className="hd-lede">Quick answers before you call us.</p>
          <p style={{ marginTop: "1.4rem" }}><Link className="hd-link" to="/disclaimer">Read the full disclaimer <ArrowUpRight aria-hidden="true" /></Link></p>
        </div>
        <Accordion collapsible className="hd-faq-list" type="single">
          {faqs.map(([q, a], i) => (
            <AccordionItem key={q} value={`faq-${i + 1}`}>
              <AccordionTrigger>{q}</AccordionTrigger>
              <AccordionContent>{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function CloseSection() {
  return (
    <section className="hd-section hd-close">
      <img alt="" aria-hidden="true" className="hd-close-img" height={1152} loading="lazy" src={deliveryPhoto} width={1536} />
      <div aria-hidden="true" className="hd-close-shade" />
      <div className="hd-wrap hd-close-in">
        <div>
          <h2>Still stuck? Talk to a person.</h2>
          <p>Skip the chatbot loop. Call, explain what happened once, and leave with a clear idea of what to do next.</p>
        </div>
        <div className="hd-close-card">
          <small><Clock aria-hidden="true" /> Call the desk</small>
          <a className="hd-phone" href={phoneHref}>{phoneLabel}</a>
          <CallButton label="Call now" ink />
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <TrustBar />
        <StatsStrip />
        <IssueGrid />
        <CoverageSection />
        <ToolsSection />
        <ProblemFinder />
        <ReadySection />
        <ScopeSection />
        <StepsSection />
        <WhySection />
        <FaqSection />
        <CloseSection />
      </main>
      <SiteFooter />
    </>
  );
}

const legalPages = {
  about: {
    title: "About Us",
    intro: "Ecom Help Desk is an independent online-shopping assistance service operated by Speed Sphere LLC.",
    updated: "Last updated: December 2026",
    sections: [
      ["Who we are", "Ecom Help Desk is operated by Speed Sphere LLC (display name: Speed Sphere), located at 33983 US-50, Londonderry, OH 45647, United States."],
      ["What we do", "We offer independent, general guidance for common online-shopping concerns, such as a missing parcel, a delayed refund, a duplicate charge, or an account problem. We help you organize your order details and prepare what to ask the retailer or service provider involved."],
      ["What we are not", "Ecom Help Desk is not a retailer, marketplace, payment processor, or delivery company, and we are not the official support team of any store or brand. We do not sell products on this website. Please read our Disclaimer for more detail."],
      ["Get in touch", "You can reach us using the contact method listed on our Contact Us page."],
    ],
  },
  "privacy-policy": {
    title: "Privacy Policy",
    intro: "This policy describes how Ecom Help Desk, operated by Speed Sphere LLC, handles information when you visit this website or contact us.",
    updated: "Last updated: December 2026",
    sections: [
      ["Who is responsible", "This website is operated by Speed Sphere LLC, 33983 US-50, Londonderry, OH 45647, United States (\"Speed Sphere\", \"we\", \"us\"). References to Ecom Help Desk are to the service we operate through this website."],
      ["Information you choose to share", "You can use the date planner and message builder without creating an account. The message builder creates its draft in your browser; Ecom Help Desk does not store the details you enter into the tools. If you contact us by phone, we may receive the information you decide to share in that conversation."],
      ["How information may be used", "Information you choose to send may be used to respond to your inquiry, provide the guidance you requested, and maintain the safety and operation of this website. Do not send shopping account passwords, payment card details, verification codes, or other sensitive credentials."],
      ["Website activity and cookies", "The website may receive basic technical information required to deliver a page, such as your browser type and the page requested. This website also loads a Google tag, which may collect technical and usage information such as your IP address, device and browser details, and pages visited, and may use cookies or similar technologies. Google handles that information under its own privacy policy. You can manage cookies through your browser settings."],
      ["Sharing and retention", "Ecom Help Desk does not sell personal information. Information may be handled by service providers necessary to operate communications and the website, subject to their applicable arrangements."],
      ["Your choices", "You may choose not to share personal information beyond what is needed to contact you. Depending on where you live, you may have rights regarding your personal information; to make a request, contact us using the details on the Contact Us page."],
      ["Children and changes", "This service is intended for a general consumer audience and is not directed to children under 13. We may update this policy when our practices or legal requirements change, and the date above will be updated when we do."],
      ["Contact about privacy", "For privacy questions, contact Speed Sphere LLC, 33983 US-50, Londonderry, OH 45647, United States, or use the contact method on the Contact Us page. Please also see our Terms and Conditions and Disclaimer."],
    ],
  },
  "terms-of-service": {
    title: "Terms and Conditions",
    intro: "These terms describe the use of the Ecom Help Desk website and independent shopping-assistance service, operated by Speed Sphere LLC.",
    updated: "Last updated: December 2026",
    sections: [
      ["Who we are", "This website and the Ecom Help Desk service are operated by Speed Sphere LLC (display name: Speed Sphere), 33983 US-50, Londonderry, OH 45647, United States. By using the website you agree to these Terms and Conditions, our Privacy Policy, and our Disclaimer. If you do not agree, please do not use the website."],
      ["What Ecom Help Desk provides", "Ecom Help Desk offers independent, general informational guidance to help consumers organize information and prepare questions about common online-shopping issues. We may suggest information to review and ways to prepare for contacting the retailer or service provider involved."],
      ["Independent shopping assistance", "Ecom Help Desk is an independent service. We are not a retailer, marketplace, delivery company, payment provider, law firm, or official support team for another company, and we do not sell products through this website. Only the relevant business can make decisions under its policies or process a refund, return, replacement, delivery update, or account change. We do not access or control shopping accounts, shipping systems, or payment accounts."],
      ["Third-party retailers and websites", "Any retailer, marketplace, carrier, payment provider, or other third-party website mentioned or linked from this site is operated independently under its own terms and privacy policy. Purchases, payments, shipping, returns, refunds, and exchanges are governed by that third party's policies, and we do not control those transactions. Third-party names, logos, and trademarks belong to their respective owners, and their mention does not imply affiliation or endorsement."],
      ["Product information and pricing", "Product details, prices, availability, discounts, and promotions can change at any time and may be incomplete or out of date. Please confirm product information and final purchase conditions with the retailer before you buy. See our Shopping Disclaimer on the Disclaimer page for more detail."],
      ["No outcome or professional-advice guarantee", "Information on this website is general and is not legal, financial, or professional advice. Individual policies, purchase terms, and consumer rights vary. We do not promise a particular result, response time, refund, replacement, delivery, or other outcome."],
      ["Your use of the tools", "The date planner is an organizational aid and relies on the dates you enter; it does not determine your retailer’s rules. The message builder creates a draft for you to review. You are responsible for checking its contents and choosing whether to send it."],
      ["Using this site", "Use the website lawfully and do not interfere with its operation, attempt to gain unauthorized access, or provide information you are not entitled to share. Do not submit passwords, full payment-card information, or verification codes."],
      ["Website content and availability", "We aim to keep the website useful, but information can be incomplete, change, or become out of date. The site and tools are offered as available and may be changed or unavailable from time to time."],
      ["Limitation of responsibility", "To the extent permitted by applicable law, Speed Sphere LLC is not responsible for losses arising from your reliance on general information on this website or from the actions of third-party retailers, carriers, or payment providers. Nothing in these terms limits any rights or remedies you have under consumer protection laws that cannot be excluded."],
      ["Contact", "For questions about these terms, contact Speed Sphere LLC, 33983 US-50, Londonderry, OH 45647, United States, or use the contact method on the Contact Us page."],
    ],
  },
  disclaimer: {
    title: "Disclaimer",
    intro: "Our Shopping Disclaimer: a plain description of what Ecom Help Desk, operated by Speed Sphere LLC, does and does not do.",
    updated: "Last updated: December 2026",
    sections: [
      ["Our role", "Ecom Help Desk provides independent shopping assistance, general product and order information, and guidance to help you prepare for dealing with an online retailer. This website does not sell products directly, and we do not process orders or payments for any purchase."],
      ["No affiliation or endorsement", "We are not officially affiliated with, endorsed by, or sponsored by any third-party retailer, marketplace, manufacturer, brand, carrier, or payment provider unless we say so explicitly. Any mention of a company is for information only."],
      ["Information can change", "Product specifications, descriptions, prices, availability, discounts, and promotional offers are set by the retailer and may change without notice. Information we provide may be incomplete or out of date, so please verify product details and the final purchase conditions with the actual retailer before you buy."],
      ["Third-party purchases and policies", "Any purchase you make elsewhere, including payment, shipping, returns, refunds, and exchanges, is subject to that retailer's own policies. We do not control third-party transactions and cannot change, cancel, or refund them unless we explicitly state otherwise. Third-party websites operate under their own terms and privacy policies, which we encourage you to read."],
      ["Trademarks", "All third-party trademarks, logos, and brand names mentioned on this website belong to their respective owners and are used for identification only."],
      ["Compensation disclosure", "If Ecom Help Desk receives advertising, affiliate, or referral compensation in connection with a link or recommendation, we will disclose it clearly where it applies."],
      ["No access to external accounts", "We do not access, control, or act within your online-shopping accounts, retailer systems, payment accounts, or delivery-provider systems. Do not share your password, one-time codes, or sensitive payment information."],
      ["General information, not decisions", "Guidance is general information to help you organize your situation and prepare questions. The retailer, marketplace, payment provider, or delivery provider involved makes decisions under its own processes and terms. Ecom Help Desk cannot issue or authorize refunds, returns, replacements, delivery changes, or account actions, and cannot guarantee a refund, replacement, delivery, response, or other outcome."],
      ["Date planner and message builder", "The date planner reflects only the dates you provide and does not establish a return window. Check the specific terms of purchase with the retailer. The message builder prepares wording for you to review; it does not send the message for you or verify that its information is correct."],
      ["No legal or financial advice", "The information on this website is not legal, financial, or professional advice. If you need advice about your rights or a financial matter, consult a qualified professional in your area."],
      ["Limitation of responsibility", "To the extent permitted by law, Speed Sphere LLC is not liable for decisions made or losses incurred in reliance on general information on this website or because of the acts of third parties. This disclaimer does not affect any consumer rights that cannot legally be limited."],
      ["Contact", "Questions about this disclaimer can be sent to Speed Sphere LLC, 33983 US-50, Londonderry, OH 45647, United States, or through the Contact Us page. See also our Terms and Conditions and Privacy Policy."],
    ],
  },
} as const;

type LegalPageName = keyof typeof legalPages;

export function LegalPage({ page }: { page: LegalPageName }) {
  const content = legalPages[page];
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hd-pagehero">
          <img alt="" aria-hidden="true" height={1152} src={deliveryPhoto} width={1536} />
          <div className="hd-wrap hd-pagehero-in">
            <h1>{content.title}</h1>
            <p>{content.intro}</p>
            <span className="hd-stamp">{content.updated}</span>
          </div>
        </section>
        <div className="hd-wrap hd-doc">
          <div className="hd-doc-layout">
            <nav aria-label="On this page" className="hd-toc">
              <b>On this page</b>
              {content.sections.map(([title]) => <a href={`#${toSlug(title)}`} key={title}>{title}</a>)}
            </nav>
            <div className="hd-doc-body">
              {content.sections.map(([title, copy]) => <section id={toSlug(title)} key={title}><h2>{title}</h2><p>{copy}</p></section>)}
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

function toSlug(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hd-pagehero">
          <img alt="" aria-hidden="true" height={1152} src={heroPhoto} width={1536} />
          <div className="hd-wrap hd-pagehero-in">
            <h1>Talk to the desk.</h1>
            <p>Tell us what you ordered and what went wrong. We will help you work out what to gather and what to ask.</p>
          </div>
        </section>
        <div className="hd-wrap hd-doc">
          <div className="hd-contact-grid">
            <div className="hd-contact-card hd-contact-card-hot">
              <Headphones aria-hidden="true" className="hd-ic" />
              <h2>Call us</h2>
              <p>The fastest way to get started.</p>
              <a className="hd-phone" href={phoneHref}>{phoneLabel}</a>
              <CallButton label="Call now" ink />
            </div>
            <div className="hd-contact-card">
              <MessageSquareText aria-hidden="true" className="hd-ic" />
              <h2>Before you call</h2>
              <p>Have your order number, dates, and any tracking details nearby. Never share passwords, verification codes, or full card numbers.</p>
              <Link className="hd-link" to="/disclaimer">Read the disclaimer <ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </div>
          <address className="hd-contact-note hd-contact-address">
            <strong>Speed Sphere LLC</strong><br />
            33983 US-50<br />
            Londonderry, OH 45647<br />
            United States
          </address>
          <p className="hd-contact-note">Calls are for general guidance only. Ecom Help Desk is independent and is not the store, carrier, or payment provider involved in your order.</p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

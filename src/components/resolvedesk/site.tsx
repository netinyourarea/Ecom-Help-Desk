import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Check,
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
  X,
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import logoImage from "@/assets/ecom-help-desk-logo.png";
import heroPhoto from "@/assets/ehd-hero.jpg";
import orderPhoto from "@/assets/ehd-call.jpg";
import parcelPhoto from "@/assets/ehd-parcel.jpg";
import deliveryPhoto from "@/assets/ehd-door.jpg";

const phoneLabel = "(855) 202-5091";
const phoneHref = "tel:+18552025091";

const links = [
  { href: "/#problems", label: "Common issues" },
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
        <span className="hd-header-call"><CallButton label="Call us" /></span>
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
            <a href="/#problems">Common issues</a>
            <a href="/#ready">Before you call</a>
            <a href="/#faqs">FAQs</a>
          </div>
          <div className="hd-footer-col">
            <h2>Fine print</h2>
            <Link to="/privacy-policy">Privacy policy</Link>
            <Link to="/terms-of-service">Terms of service</Link>
            <Link to="/disclaimer">Disclaimer</Link>
          </div>
          <div className="hd-footer-col">
            <h2>Talk to a person</h2>
            <a href={phoneHref}>{phoneLabel}</a>
            <Link to="/contact">Contact page</Link>
          </div>
        </div>
        <p className="hd-footer-note">
          Ecom Help Desk is an independent assistance and informational service. We are not a retailer, marketplace, payment processor, or delivery company. We cannot guarantee refunds, replacements, deliveries, or outcomes.
        </p>
        <div className="hd-footer-bottom">© 2026 Ecom Help Desk. All rights reserved.</div>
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
        <h1>Trouble with an online order? Work out your next move.</h1>
        <p className="hd-hero-sub">
          Waiting on a parcel, chasing a refund, or stuck on a return? Ecom Help Desk is an independent phone desk that helps you understand your options and get ready to contact the store.
        </p>
        <div className="hd-hero-actions">
          <CallButton />
          <a className="hd-hero-phone" href={phoneHref}>{phoneLabel}</a>
          <a className="hd-link" href="#problems">What are you dealing with <ArrowRight aria-hidden="true" /></a>
        </div>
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
    { icon: Headphones, title: "Talk to a person", copy: "One phone call to sort out your next step." },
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
] as const;

function ProblemFinder() {
  const [active, setActive] = useState<(typeof problems)[number]["id"]>("missing");
  const current = problems.find((p) => p.id === active) ?? problems[0];

  return (
    <section className="hd-section" id="problems">
      <div className="hd-wrap">
        <h2 className="hd-h2">Which of these sounds like you?</h2>
        <p className="hd-lede">Choose your situation to see what to collect and what to ask before you pick up the phone.</p>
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
        <p className="hd-lede">You don't need everything. The more you have, the faster we can help you sort out your next step.</p>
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
  ["Plain-language answers", "No jargon. We explain how returns, refunds, and deliveries usually work."],
  ["Organized details", "Know which order information and proof are worth having within reach."],
  ["A clearer conversation", "Walk into your next contact with the store knowing what to ask."],
  ["Independent view", "We work for you, not for the retailer, carrier, or bank."],
];

function WhySection() {
  return (
    <section className="hd-section" id="why">
      <div className="hd-wrap">
        <h2 className="hd-h2">Why people call Ecom Help Desk.</h2>
        <p className="hd-lede">Online shopping problems get messy fast. We help you slow down and see the whole picture.</p>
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
];
const cannotDo = [
  ["Issue a refund or replacement", "Only the store or payment provider can."],
  ["Log in to your accounts", "Never share a password or verification code with anyone."],
  ["Promise a result", "Outcomes depend on the store's policy and your rights."],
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
          <h2 className="hd-h2">What happens when you call.</h2>
          <ol className="hd-steps-list">
            <li><h3>Tell us what happened</h3><p>Describe the order, the problem, and anything you have already tried.</p></li>
            <li><h3>Understand your options</h3><p>We explain how these cases usually work and which details are worth having.</p></li>
            <li><h3>Take the next step</h3><p>You contact the retailer, carrier, or payment provider with a clear request.</p></li>
          </ol>
        </div>
      </div>
    </section>
  );
}

const faqs = [
  ["Are you the store's official support line?", "No. Ecom Help Desk is independent and has no affiliation with any retailer or marketplace. We can't speak for them or see their records."],
  ["Can you refund my order or send a replacement?", "No. Only the retailer or your payment provider can do that. We help you understand the process and prepare what to say."],
  ["Will you ask for my password or card number?", "Never. Don't share passwords, verification codes, or full card details with anyone who contacts you about an order."],
  ["Will I definitely get my money back?", "We can't promise that. The result depends on the store's policy, how and when you bought, and the consumer rights where you live."],
  ["My tracking says delivered but I have nothing. What now?", "Call us. We'll help you check the delivery details and gather what you need to raise it with the store or carrier."],
  ["The item arrived damaged or wrong. Can you help?", "We'll walk you through documenting it and deciding whether to ask for a return, a replacement, or a refund."],
  ["Do you work for any shopping companies?", "No, and we never pose as one. We only work for the person calling."],
  ["How do I get started?", "Call (855) 202-5091 and tell us what happened. Keep your order number and dates close by."],
] as const;

function FaqSection() {
  return (
    <section className="hd-section" id="faqs">
      <div className="hd-wrap hd-faq-grid">
        <div>
          <h2 className="hd-h2">Questions people ask first.</h2>
          <p className="hd-lede">Plain answers about what we can and can't do.</p>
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
          <h2>Stop refreshing the tracking page.</h2>
          <p>Call us, explain what happened, and leave with a clear idea of what to do next.</p>
        </div>
        <div className="hd-close-card">
          <small>Call the desk</small>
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
  "privacy-policy": {
    eyebrow: "Your information",
    title: "Privacy policy",
    intro: "This policy describes how Ecom Help Desk handles information when you visit this website or contact us. It is written for the service as described here and should be reviewed against actual business practices before publication.",
    updated: "Last updated: November 2026",
    sections: [
      ["Information you choose to share", "You can use the date planner and message builder without creating an account. The message builder creates its draft in your browser; Ecom Help Desk does not store the details you enter into the tools. If you contact us by phone or email, we may receive the information you decide to share in that conversation."],
      ["How information may be used", "Information you choose to send may be used to respond to your inquiry, provide the guidance you requested, and maintain the safety and operation of this website. Do not send shopping account passwords, payment card details, verification codes, or other sensitive credentials."],
      ["Website activity and cookies", "The website may receive basic technical information required to deliver a page, such as your browser type and the page requested. [Confirm whether the published website uses analytics, advertising, cookies, or similar tracking before launch, and update this section if it does.]"],
      ["Sharing and retention", "Ecom Help Desk does not sell personal information. Information may be handled by service providers necessary to operate communications and the website, subject to their applicable arrangements. [Add confirmed retention practices, service providers, and contact channels before publishing this policy.]"],
      ["Your choices", "You may choose not to share personal information beyond what is needed to contact you. Privacy rights depend on where you live and the actual business location and practices; [add the applicable rights request process and response contact after confirming them]."],
      ["Children and changes", "This service is intended for a general consumer audience and is not directed to children under 13. We may update this policy when our practices or legal requirements change. The effective date above should be updated whenever the policy is revised."],
      ["Contact about privacy", "Contact Ecom Help Desk using the details on the Contact page. [Add and confirm a business contact address and the applicable privacy contact before this policy is published.]"],
    ],
  },
  "terms-of-service": {
    eyebrow: "Before you use our service",
    title: "Terms of service",
    intro: "These terms describe the intended use of the Ecom Help Desk website and general shopping-assistance service. They are a working draft for the service described here and should be reviewed for the actual business and the laws that apply before publication.",
    updated: "Last updated: November 2026",
    sections: [
      ["What Ecom Help Desk provides", "Ecom Help Desk offers independent, general informational guidance to help consumers organize information and prepare questions about common online-shopping issues. We may suggest information to review and ways to prepare for contacting the retailer or service provider involved."],
      ["Independent service and limits", "Ecom Help Desk is not a retailer, marketplace, delivery company, payment provider, law firm, or official support team for another company. We do not access or control shopping accounts, shipping systems, or payment accounts. Only the relevant business can make decisions under its policies or process a refund, return, replacement, delivery update, or account change."],
      ["No outcome or professional-advice guarantee", "Information on this website is general and is not legal, financial, or professional advice. Individual policies, purchase terms, and consumer rights vary. We do not promise a particular result, response time, refund, replacement, delivery, or other outcome."],
      ["Your use of the tools", "The date planner is an organizational aid and relies on the dates you enter; it does not determine your retailer’s rules. The message builder creates a draft for you to review. You are responsible for checking its contents and choosing whether to send it."],
      ["Using this site", "Use the website lawfully and do not interfere with its operation, attempt to gain unauthorized access, or provide information you are not entitled to share. Do not submit passwords, full payment-card information, or verification codes."],
      ["Website content and availability", "We aim to keep the website useful, but information can be incomplete, change, or become out of date. The site and tools are offered as available and may be changed or unavailable from time to time."],
      ["Details to confirm", "[Add confirmed governing-law, dispute-resolution, limitation-of-liability, company identity, and service-contact language after obtaining appropriate legal review. Do not treat this draft as a complete jurisdiction-specific contract.]"],
      ["Contact", "For questions about these terms, use the contact details on the Contact page. The terms should display a confirmed effective date and be made available before the service is used."],
    ],
  },
  disclaimer: {
    eyebrow: "Clear about what we do",
    title: "Disclaimer",
    intro: "A straightforward description of the boundaries of Ecom Help Desk’s independent shopping-assistance service.",
    updated: "Last updated: November 2026",
    sections: [
      ["Independent informational assistance", "Ecom Help Desk is an independent assistance and informational service. We are not a retailer, marketplace, payment processor, delivery company, or official retailer support service, and we are not affiliated with or endorsed by those businesses."],
      ["No access to external accounts", "We do not access, control, or act within your online-shopping accounts, retailer systems, payment accounts, or delivery-provider systems. Do not share your password, one-time codes, or sensitive payment information."],
      ["General information, not decisions", "Guidance is general information to help you organize your situation and prepare questions. The retailer, marketplace, payment provider, or delivery provider involved makes decisions under its own processes and terms. Ecom Help Desk cannot issue or authorize refunds, returns, replacements, delivery changes, or account actions."],
      ["No guaranteed result", "Return eligibility, delivery outcomes, payment decisions, and refunds depend on the relevant business’s policies, purchase conditions, and applicable consumer protections. Ecom Help Desk cannot guarantee a refund, replacement, delivery, response, or other outcome."],
      ["Date planner and message builder", "The date planner reflects only the dates you provide and does not establish a return window. Check the specific terms of purchase with the retailer. The message builder prepares wording for you to review; it does not send the message for you or verify that its information is correct."],
      ["No legal or financial advice", "The information on this website is not legal, financial, or professional advice. If you need advice about your rights or a financial matter, consult a qualified professional in your area."],
      ["Contact", "For questions about this disclaimer or independent guidance, visit our Contact page. [Confirm and publish appropriate contact details before launch.]"],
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
          <p className="hd-contact-note">Calls are for general guidance only. Ecom Help Desk is independent and is not the store, carrier, or payment provider involved in your order.</p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

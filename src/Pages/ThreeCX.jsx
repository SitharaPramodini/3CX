import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  MessageSquare,
  Video,
  Users,
  Headphones,
  Smartphone,
  ShieldCheck,
  Cloud,
  Server,
  PlugZap,
  BarChart3,
  Globe,
  Building2,
  CheckCircle2,
  ArrowRight,
  Wrench,
  GraduationCap,
  LifeBuoy,
  ChevronDown,
  BadgeCheck,
} from "lucide-react";
// import ContactUs from "../Components/Home-Components/ContactUs";
// import Footer from "../Components/Footer";
import { siteConfig } from "../config/site";
import { useScrollAnimations, refreshScrollTriggers } from "../hooks/use-scroll-animations";
import bgvideo from "/Network.mp4";

/* ==========================================================================
   3CX PARTNER PAGE - Fentons Information Technology (FIT)
   --------------------------------------------------------------------------
   Everything that normally needs changing lives in the CONFIG block below.
   Artwork comes from the 3CX Sales & Marketing Kit and lives in /public/3cx/.
   The partner badge is the one asset not yet supplied - drop it in at the
   path below and it appears automatically; until then its slot is skipped.
   ========================================================================== */

/* --- CONFIG -------------------------------------------------------------- */

// TODO: replace with the live referral link from the 3CX Partner Portal
// dashboard (Dashboard -> "Your Referral Link"). Every CTA on this page and
// the email-signature snippet at the foot of this file use this one value.
const REFERRAL_URL = "https://www.3cx.com/?referrer=REPLACE_WITH_FIT_REFERRAL_ID";

// 3CX reseller directory listing for Sri Lanka.
const RESELLER_DIRECTORY_URL = "https://www.3cx.com/ordering/find-reseller/";

const PAGE_PATH = "/3cx";
const PAGE_URL = `${siteConfig.url}${PAGE_PATH}`;

// Artwork from the 3CX Sales & Marketing Kit, served from /public/3cx/.
const ASSETS = {
  logo: "/3cx/3CX_logo.svg.webp",
  banner: "/3cx/bannerelement.webp",
  // Not yet supplied - drop the Silver+ partner badge here and it renders.
  partnerBadge: "/3cx/3cx-partner-badge.png",
  screenshots: [
    {
      src: "/3cx/web.png",
      title: "3CX Web Client",
      caption:
        "Calls, chat, video and live presence for the whole team in one browser tab - nothing to install.",
    },
    {
      src: "/3cx/mobile.png",
      title: "iOS & Android Apps",
      caption:
        "Your office extension on your phone: calls, SMS and team chat, all on your company number.",
    },
    {
      src: "/3cx/3rd-Video-Confering.png",
      title: "Video Conferencing",
      caption:
        "Browser-based meetings with screen sharing, remote assistance and whiteboard. Guests join by link.",
    },
    {
      src: "/3cx/1st-Live-Chat.png",
      title: "Website Live Chat",
      caption:
        "Visitors chat from your site and escalate to a call in one click - answered in the same agent inbox as WhatsApp and SMS.",
    },
    {
      src: "/3cx/callreport.png",
      title: "Desktop App & Receptionist Panel",
      caption:
        "Drag-and-drop call transfer, live queue and extension status, and a full view of who is on a call right now.",
    },
    {
      src: "/3cx/admin-console.png",
      title: "Settings & Management",
      caption:
        "Call forwarding rules, voicemail, greetings, integrations and Microsoft 365 sync - managed from the web console.",
    },
  ],
};

/* --- CONTENT ------------------------------------------------------------- */

const FEATURES = [
  {
    icon: Phone,
    title: "Full-featured IP PBX",
    body: "Extensions, IVR/auto-attendant, ring groups, call forwarding, voicemail-to-email, call recording and hot desking - standard, not add-ons.",
  },
  {
    icon: Globe,
    title: "Web client & desktop apps",
    body: "Make and take calls from Chrome, Edge or Firefox, or from the Windows and macOS desktop apps. No plugins, no per-seat software to roll out.",
  },
  {
    icon: Smartphone,
    title: "iOS & Android apps",
    body: "Staff carry their office extension with them. Calls route over Wi-Fi or mobile data and still show the company number.",
  },
  {
    icon: Video,
    title: "Video conferencing included",
    body: "Browser-based meetings with screen sharing, remote assistance, polls and whiteboard. Participants join by link - no account, no download.",
  },
  {
    icon: MessageSquare,
    title: "Live chat, WhatsApp & SMS",
    body: "Put live chat on your website and connect WhatsApp Business, Facebook Messenger and SMS. Every conversation lands in the same agent inbox and can be escalated to a call.",
  },
  {
    icon: Headphones,
    title: "Contact centre features",
    body: "Call queues with SLA alerts, skills-based routing, listen-in/whisper/barge, callback, and a live switchboard for supervisors.",
  },
  {
    icon: BarChart3,
    title: "Reporting & analytics",
    body: "Queue performance, abandoned-call rates, agent login history and cost reporting - scheduled to your inbox or viewed on a live wallboard.",
  },
  {
    icon: PlugZap,
    title: "CRM & Microsoft 365 integration",
    body: "Click-to-dial and automatic call journaling with Salesforce, HubSpot, Zoho, Zendesk, Freshdesk and more. Microsoft 365 contact and calendar sync, plus Teams routing.",
  },
  {
    icon: Building2,
    title: "Hotel PMS integration",
    body: "Room status, wake-up calls, mini-bar posting and billing against leading property management systems - a fit we deploy regularly in Sri Lankan hospitality.",
  },
  {
    icon: ShieldCheck,
    title: "Security built in",
    body: "Automatic A+ rated SSL certificates, built-in anti-fraud and IP blacklisting, encrypted calls and scheduled backups.",
  },
  {
    icon: Cloud,
    title: "Open SIP standards",
    body: "Works with your choice of SIP trunk provider and with Yealink, Fanvil, Snom and Grandstream handsets. No vendor lock-in on hardware or carrier.",
  },
  {
    icon: Users,
    title: "Licensed by system, not per seat",
    body: "Licensing is based on simultaneous calls, so you add extensions as the team grows without buying a licence for every new user.",
  },
];

const DEPLOYMENTS = [
  {
    icon: Cloud,
    title: "Hosted by 3CX",
    body: "A dedicated instance provisioned and maintained for you in the cloud. Fastest to stand up, with no server to own.",
    points: ["Zero infrastructure", "Automatic updates & backups", "Deploy in days"],
  },
  {
    icon: Server,
    title: "On-premise",
    body: "Run 3CX on your own server or appliance inside your network - the usual choice where call data must stay on site.",
    points: ["Full data residency", "Reuse existing hardware", "Works with local PRI/SIP gateways"],
  },
  {
    icon: Globe,
    title: "Your own cloud",
    body: "Deploy into your existing AWS, Azure, Google Cloud or local data centre tenancy under your own governance.",
    points: ["Your cloud account", "Your security policy", "Scales with the business"],
  },
];

const EDITIONS = [
  {
    name: "3CX StartUp",
    tag: "Free tier available",
    body: "For small teams getting started. A hosted instance with the web client, mobile apps, video conferencing and live chat.",
    points: [
      "Small user count, hosted by 3CX",
      "Web client, mobile apps & video meetings",
      "Live chat and WhatsApp messaging",
      "Ideal for pilots and branch offices",
    ],
  },
  {
    name: "3CX Pro",
    tag: "Most deployed by FIT",
    body: "The standard choice for established businesses - adds the contact centre and integration features most teams end up needing.",
    points: [
      "Call queues, switchboard & call recording",
      "CRM and Microsoft 365 integration",
      "Hotel PMS integration",
      "Any deployment: hosted, on-premise or your cloud",
      "Licensed by simultaneous calls",
    ],
    highlight: true,
  },
  {
    name: "3CX Enterprise",
    tag: "For scale & resilience",
    body: "For larger or multi-site operations that need higher availability and tighter control over upgrades.",
    points: [
      "Standby licence for failover",
      "Control over upgrade timing",
      "Custom IP phone provisioning & logos",
      "Multi-site and multi-tenant ready",
    ],
  },
];

const FIT_SERVICES = [
  {
    icon: Wrench,
    title: "Design & deployment",
    body: "Dial-plan design, number porting, SIP trunk selection, handset provisioning and cutover - planned so the phones never stop ringing.",
  },
  {
    icon: PlugZap,
    title: "Integration",
    body: "CRM, Microsoft 365, hotel PMS and contact-centre workflows wired into the platforms your team already uses.",
  },
  {
    icon: Server,
    title: "Migration from legacy PABX",
    body: "Phased migration off analogue, TDM and end-of-life IP PABX systems, keeping existing numbers and gateways where it makes sense.",
  },
  {
    icon: GraduationCap,
    title: "Training & adoption",
    body: "Administrator and end-user training so the features you paid for are actually used from week one.",
  },
  {
    icon: LifeBuoy,
    title: "Support & managed service",
    body: "Local Sri Lankan support with SLA-backed response, proactive monitoring, patching and licence renewal handled for you.",
  },
  {
    icon: BarChart3,
    title: "Licensing & advisory",
    body: "Right-sizing simultaneous-call licences and deployment model so you are not paying for capacity you will never use.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Discovery",
    body: "We review your current PABX, call volumes, trunk contracts, sites and integration needs.",
  },
  {
    step: "02",
    title: "Design & proposal",
    body: "You get a sized 3CX design, deployment option, licence tier and a fixed-scope quotation.",
  },
  {
    step: "03",
    title: "Deployment",
    body: "Build, configure, integrate and provision handsets - tested in parallel with your live system.",
  },
  {
    step: "04",
    title: "Cutover & training",
    body: "Numbers ported, staff trained, legacy system retired on an agreed date with rollback cover.",
  },
  {
    step: "05",
    title: "Support",
    body: "Ongoing SLA support, monitoring, version upgrades and annual licence management.",
  },
];

const FAQS = [
  {
    q: "Is FIT an authorised 3CX partner in Sri Lanka?",
    a: "Yes. Fentons Information Technology is an authorised 3CX partner serving customers across Sri Lanka, with engineers experienced in 3CX design, deployment and support. Partners can be verified in the official 3CX reseller directory.",
  },
  {
    q: "Can we keep our existing phone numbers and handsets?",
    a: "In almost every case, yes. 3CX works over open SIP standards, so existing DIDs can be ported or trunked across, and supported IP handsets from Yealink, Fanvil, Snom and Grandstream can be re-provisioned rather than replaced. We confirm what is reusable during discovery.",
  },
  {
    q: "Should we host 3CX in the cloud or on-premise?",
    a: "Both are fully supported. Cloud hosting removes the server and gets you live fastest; on-premise suits organisations with data-residency requirements or existing PRI/SIP gateway infrastructure. We will recommend one after reviewing your sites, call volumes and compliance obligations.",
  },
  {
    q: "How is 3CX licensed?",
    a: "3CX is licensed per system based on simultaneous calls rather than per user, so adding extensions as your team grows does not automatically add licence cost. FIT will size the right tier and simultaneous-call count for your call patterns.",
  },
  {
    q: "Does 3CX replace our contact centre software?",
    a: "For most mid-sized operations, yes. Call queues, skills-based routing, callback, live monitoring, wallboards and reporting are included in the higher tiers, alongside website live chat, WhatsApp and SMS in the same agent interface.",
  },
  {
    q: "What support does FIT provide after go-live?",
    a: "Local, SLA-backed support from our Colombo team, covering incident response, moves/adds/changes, proactive monitoring, version upgrades and annual licence renewals. Managed service options are available if you would rather we run the platform entirely.",
  },
];

/* --- SHARED UI ----------------------------------------------------------- */

/* Hover vocabulary, matching the house style in WhyChoose.css and ContactUs:
   a faint orange wash, an orange border, a small lift, and an icon chip that
   fills solid orange. Motion is dropped for reduced-motion users; the colour
   change stays, so the hover is never invisible. */
const CARD_BASE =
  "rounded-lg border border-gray-700 bg-gray-800 transition-all duration-300 ease-out";

const CARD_HOVER =
  "hover:-translate-y-1 hover:border-[#ff6000]/60 hover:bg-[#ff6000]/[0.06] hover:shadow-xl hover:shadow-[#ff6000]/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0";

const ICON_CHIP =
  "grid h-12 w-12 place-items-center rounded-lg border border-[#ff6000]/30 bg-[#ff6000]/10 text-[#ff6000] transition-colors duration-300 group-hover:border-[#ff6000] group-hover:bg-[#ff6000] group-hover:text-white";

/**
 * Image that degrades gracefully when a Sales & Marketing Kit asset has not
 * been dropped into /public/3cx/ yet: `optional` images disappear, the rest
 * leave a labelled placeholder naming the file that is missing.
 */
const AssetImg = ({ src, alt, className = "", boxClassName = "", optional = false }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    if (optional) return null;

    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-gray-600 bg-gray-800/60 p-6 text-center ${boxClassName}`}
      >
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff6000]">
          3CX asset
        </span>
        <span className="break-all text-[0.7rem] text-gray-400">{src}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={className}
      onError={() => setFailed(true)}
      onLoad={refreshScrollTriggers}
    />
  );
};

const SectionHeading = ({ eyebrow, title, intro, center = false }) => (
  <div data-anim="heading" className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
    {eyebrow && (
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#ff6000] sm:text-sm">
        {eyebrow}
      </p>
    )}
    <h2 className="mt-4 text-3xl font-bold leading-tight text-white md:text-4xl">{title}</h2>
    {intro && <p className="mt-5 text-base leading-relaxed text-gray-300 md:text-lg">{intro}</p>}
  </div>
);

const ReferralButton = ({ children, className = "" }) => (
  <a
    href={REFERRAL_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={`btn group inline-flex items-center gap-2 bg-[#ff6000] px-7 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f83d00] hover:shadow-lg hover:shadow-[#ff6000]/40 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${className}`}
  >
    {children}
    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0" />
  </a>
);

/** Outline button - the quieter twin of ReferralButton. */
const GhostButton = ({ to, href, children, className = "" }) => {
  const classes = `btn inline-flex items-center justify-center gap-2 border border-gray-600 bg-transparent px-7 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ff6000] hover:bg-[#ff6000]/10 hover:text-[#ff6000] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${className}`;

  return to ? (
    <Link to={to} className={classes}>
      {children}
    </Link>
  ) : (
    <a href={href} className={classes}>
      {children}
    </a>
  );
};

/* --- SEO ----------------------------------------------------------------- */

const META_TITLE = "3CX Partner Sri Lanka | 3CX IP PABX, VoIP & Contact Centre - Fentons IT";
const META_DESCRIPTION =
  "Fentons Information Technology is an authorised 3CX partner in Sri Lanka. 3CX IP PABX, VoIP, video conferencing, live chat, WhatsApp and contact centre - designed, deployed and supported locally.";
const META_KEYWORDS =
  "3CX Sri Lanka, 3CX partner Sri Lanka, 3CX reseller Sri Lanka, 3CX IP PABX, VoIP Sri Lanka, IP telephony Sri Lanka, 3CX contact centre, unified communications Sri Lanka, Fentons IT, FentonsIT";

/** Create or update a <meta>/<link> tag, remembering how to undo the change. */
const upsertTag = (tagName, matchAttr, matchValue, contentAttr, value, undo) => {
  const selector = `${tagName}[${matchAttr}="${matchValue}"]`;
  let el = document.head.querySelector(selector);

  if (el) {
    const previous = el.getAttribute(contentAttr);
    undo.push(() => el.setAttribute(contentAttr, previous));
  } else {
    el = document.createElement(tagName);
    el.setAttribute(matchAttr, matchValue);
    document.head.appendChild(el);
    undo.push(() => el.remove());
  }

  el.setAttribute(contentAttr, value);
};

const useThreeCXSeo = () => {
  useEffect(() => {
    const undo = [];
    const previousTitle = document.title;
    document.title = META_TITLE;
    undo.push(() => {
      document.title = previousTitle;
    });

    const meta = [
      ["name", "description", META_DESCRIPTION],
      ["name", "keywords", META_KEYWORDS],
      ["name", "robots", "index, follow"],
      ["property", "og:type", "website"],
      ["property", "og:site_name", "Fentons IT"],
      ["property", "og:title", META_TITLE],
      ["property", "og:description", META_DESCRIPTION],
      ["property", "og:url", PAGE_URL],
      ["property", "og:image", `${siteConfig.url}/logo.png`],
      ["name", "twitter:card", "summary_large_image"],
      ["name", "twitter:title", META_TITLE],
      ["name", "twitter:description", META_DESCRIPTION],
      ["name", "twitter:image", `${siteConfig.url}/logo.png`],
    ];

    meta.forEach(([attr, key, value]) => upsertTag("meta", attr, key, "content", value, undo));
    upsertTag("link", "rel", "canonical", "href", PAGE_URL, undo);

    // Structured data: the service itself, the FAQ block and breadcrumbs.
    const jsonLd = document.createElement("script");
    jsonLd.type = "application/ld+json";
    jsonLd.textContent = JSON.stringify([
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "3CX IP PABX, VoIP & Contact Centre Solutions",
        serviceType: "3CX Unified Communications",
        url: PAGE_URL,
        brand: { "@type": "Brand", name: "3CX" },
        areaServed: { "@type": "Country", name: "Sri Lanka" },
        provider: {
          "@type": "Organization",
          name: "Fentons Information Technology",
          alternateName: "Fentons IT",
          url: siteConfig.url,
          logo: `${siteConfig.url}/logo.png`,
          telephone: siteConfig.contact.phone,
          email: siteConfig.contact.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: "JFI Tower III, 11th Floor, 75, Piyadasa Sirisena Mawatha",
            addressLocality: "Colombo 10",
            addressCountry: "LK",
          },
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQS.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${siteConfig.url}/`,
          },
          { "@type": "ListItem", position: 2, name: "3CX", item: PAGE_URL },
        ],
      },
    ]);
    document.head.appendChild(jsonLd);
    undo.push(() => jsonLd.remove());

    return () => undo.reverse().forEach((fn) => fn());
  }, []);
};

/* --- PAGE ---------------------------------------------------------------- */

const ThreeCX = () => {
  const [openFaq, setOpenFaq] = useState(0);
  useThreeCXSeo();
  const scope = useScrollAnimations();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Opening an answer changes page height, which invalidates every trigger
  // measured below it.
  useEffect(() => {
    refreshScrollTriggers();
  }, [openFaq]);

  return (
    <div ref={scope} className="bg-gray-900 text-gray-100">
      {/* ---------- HERO ---------- */}
      <section data-anim="hero" className="land relative flex w-full overflow-hidden bg-slate-900">
        <video
          autoPlay
          muted
          loop
          playsInline
          data-anim="hero-media"
          className="absolute left-0 top-0 h-full w-full object-cover"
        >
          <source src={bgvideo} type="video/mp4" />
          Your browser does not support HTML5 video.
        </video>

        <div className="relative z-10 w-full bg-black/70 px-4 py-28 sm:px-6 lg:px-10 lg:py-32">
          <div
            data-anim="hero-copy"
            className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16"
          >
            <div>
              {/* 3CX logo sits on white - the official mark is blue/grey and
                  must not be recoloured or placed on a dark ground. */}
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center rounded-lg bg-white px-4 py-2.5">
                  <AssetImg
                    src={ASSETS.logo}
                    alt="3CX"
                    className="h-6 w-auto object-contain sm:h-7"
                    boxClassName="h-6 w-20"
                  />
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#ff6000]/40 bg-[#ff6000]/10 px-4 py-1.5">
                  <BadgeCheck className="h-4 w-4 flex-shrink-0 text-[#ff6000]" />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff6000]">
                    Authorised Partner - Sri Lanka
                  </span>
                </span>
              </div>

              <h1 className="mt-6 text-3xl font-bold leading-tight text-white md:text-5xl md:leading-[1.15]">
                3CX Business Phone System,
                <br className="hidden md:block" /> delivered and supported by FIT
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-300 md:text-xl md:leading-[1.6]">
                Calls, video meetings, website live chat, WhatsApp and SMS on one open-standards
                platform - licensed by system instead of per user. Fentons Information Technology
                designs, deploys and supports 3CX for organisations across Sri Lanka.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                <ReferralButton>Try 3CX free</ReferralButton>
                <GhostButton to="/contact">Request a quotation</GhostButton>
              </div>

              <p className="mt-6 text-sm text-gray-400">
                Already running a PABX? Ask us about a phased migration that keeps your existing
                numbers.
              </p>
            </div>

            {/* Hero banner element from the Sales & Marketing Kit */}
            <div className="flex flex-col items-center gap-7">
              <AssetImg
                src={ASSETS.banner}
                alt="3CX running on the web client, mobile app and a desk phone"
                className="w-full max-w-2xl object-contain drop-shadow-2xl"
                boxClassName="aspect-[1024/535] w-full max-w-2xl"
              />

              <div className="flex flex-col items-center gap-4">
                <AssetImg
                  src={ASSETS.partnerBadge}
                  alt="3CX Partner badge - Fentons Information Technology"
                  className="w-40 max-w-full object-contain"
                  optional
                />
                <a
                  href={RESELLER_DIRECTORY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center text-xs text-gray-400 underline-offset-4 transition-colors hover:text-[#ff6000] hover:underline"
                >
                  Find us in the official 3CX reseller directory
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- WHAT IS 3CX ---------- */}
      <section className="px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="What is 3CX"
            title="An open-standards communications platform, not just a phone system"
            intro="3CX is a software-based PBX that runs in the cloud or on your own server. It replaces the hardware PABX with a platform your team reaches from a browser, a desktop app or a mobile phone - and it brings website live chat, WhatsApp, SMS and video conferencing into the same place as voice."
          />

          <div data-anim="stagger" className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { value: "350,000+", label: "Customers worldwide" },
              { value: "Open SIP", label: "Your choice of trunk & handset" },
              { value: "Per system", label: "Licensed by simultaneous calls" },
              { value: "Cloud or on-prem", label: "Deploy it your way" },
            ].map(({ value, label }) => (
              <div key={label} className={`${CARD_BASE} ${CARD_HOVER} p-6`}>
                <p className="text-2xl font-bold text-[#ff6000]">{value}</p>
                <p className="mt-2 text-sm text-gray-300">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FEATURES ---------- */}
      <section className="bg-gray-800/40 px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Capabilities"
            title="Everything your teams need to talk to customers"
            intro="The feature set below ships with the platform. There is no separate licence for the mobile apps, the video bridge or the live chat widget."
            center
          />

          <div data-anim="stagger" className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, body }) => (
              <div key={title} className={`group ${CARD_BASE} ${CARD_HOVER} p-7`}>
                <span className={ICON_CHIP}>
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white transition-colors duration-300 group-hover:text-[#ff6000]">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-300 transition-colors duration-300 group-hover:text-gray-200">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- SCREENSHOTS ---------- */}
      <section className="px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Product screenshots"
            title="See 3CX in use"
            intro="Production screens from the 3CX web client, apps and management console."
            center
          />

          <div data-anim="stagger" className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {ASSETS.screenshots.map(({ src, title, caption }) => (
              <figure key={src} className={`group overflow-hidden ${CARD_BASE} ${CARD_HOVER}`}>
                {/* Kit screenshots are all 1200x680, so an exact-ratio box
                    shows each one whole with nothing cropped. The frame clips
                    the zoom, so the card itself never changes size. */}
                <div className="overflow-hidden border-b border-gray-700 transition-colors duration-300 group-hover:border-[#ff6000]/60">
                  <AssetImg
                    src={src}
                    alt={`3CX ${title} screenshot`}
                    className="aspect-[1200/680] w-full bg-gray-900 object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    boxClassName="aspect-[1200/680]"
                  />
                </div>
                <figcaption className="p-6">
                  <h3 className="text-base font-semibold text-white transition-colors duration-300 group-hover:text-[#ff6000]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-300">{caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- DEPLOYMENT ---------- */}
      <section className="bg-gray-800/40 px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Deployment options"
            title="Hosted, on-premise, or in your own cloud"
            intro="The same software and the same licence. We will recommend a model based on your sites, call volumes and data-residency requirements."
          />

          <div data-anim="stagger" className="mt-14 grid gap-6 lg:grid-cols-3">
            {DEPLOYMENTS.map(({ icon: Icon, title, body, points }) => (
              <div key={title} className={`group flex flex-col ${CARD_BASE} ${CARD_HOVER} p-8`}>
                <span className={ICON_CHIP}>
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-white transition-colors duration-300 group-hover:text-[#ff6000]">
                  {title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-300">{body}</p>
                <ul className="mt-6 space-y-3">
                  {points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-gray-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#ff6000]" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- EDITIONS ---------- */}
      <section className="px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Editions"
            title="Pick the tier that matches how you work"
            intro="3CX is licensed per system on simultaneous calls. Feature availability varies by tier and 3CX updates its packaging periodically - talk to FIT for the current licence options and pricing in Sri Lanka."
            center
          />

          <div data-anim="stagger" className="mt-14 grid gap-6 lg:grid-cols-3">
            {EDITIONS.map(({ name, tag, body, points, highlight }) => (
              <div
                key={name}
                className={`group flex flex-col rounded-lg border bg-gray-800 p-8 transition-all duration-300 ease-out ${CARD_HOVER} ${
                  highlight
                    ? "border-[#ff6000] ring-1 ring-[#ff6000]/30 hover:ring-[#ff6000]/60"
                    : "border-gray-700"
                }`}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff6000]">
                  {tag}
                </p>
                <h3 className="mt-3 text-2xl font-bold text-white transition-colors duration-300 group-hover:text-[#ff6000]">
                  {name}
                </h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-gray-300">{body}</p>
                <ul className="mt-6 space-y-3">
                  {points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-gray-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#ff6000]" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-3xl text-center text-xs leading-relaxed text-gray-500">
            Edition names, feature allocation and pricing are set by 3CX and are subject to change.
            This page is a summary - FIT will confirm the exact licence, simultaneous-call count and
            cost in your quotation.
          </p>
        </div>
      </section>

      {/* ---------- WHY FIT ---------- */}
      <section className="bg-gray-800/40 px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Why buy 3CX from FIT"
            title="The licence is the easy part"
            intro="3CX is straightforward software. Getting a phone estate cut over without dropping a customer call is not. That is the part we do - and we have done it across banking, hospitality, manufacturing, government and enterprise in Sri Lanka."
          />

          <div data-anim="stagger" className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FIT_SERVICES.map(({ icon: Icon, title, body }) => (
              <div key={title} className={`group ${CARD_BASE} ${CARD_HOVER} p-7`}>
                <span className={ICON_CHIP}>
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white transition-colors duration-300 group-hover:text-[#ff6000]">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-300 transition-colors duration-300 group-hover:text-gray-200">
                  {body}
                </p>
              </div>
            ))}
          </div>

          {/* Reference deployment */}
          <div className="mt-12 rounded-lg border border-gray-700 bg-gray-900 p-8 transition-colors duration-300 hover:border-[#ff6000]/60 lg:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#ff6000]">
              Reference deployment
            </p>
            <h3 className="mt-4 text-2xl font-bold text-white">
              Diesel &amp; Motor Engineering PLC (DIMO)
            </h3>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-gray-300">
              FIT implemented a 3CX IP Telephony (PABX) and Contact Centre solution for over 200
              users, improving business communications, customer engagement and operational
              efficiency across the organisation.
            </p>
            <Link
              to="/stories"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#ff6000] transition-colors hover:text-[#ff8a3d]"
            >
              More client stories
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- PROCESS ---------- */}
      <section className="px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="How we deliver" title="From first call to live system" />

          <div data-anim="stagger" className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {STEPS.map(({ step, title, body }) => (
              <div key={step} className={`group ${CARD_BASE} ${CARD_HOVER} p-6`}>
                <span className="text-3xl font-bold text-[#ff6000]/40 transition-colors duration-300 group-hover:text-[#ff6000]">
                  {step}
                </span>
                <h3 className="mt-3 text-base font-semibold text-white transition-colors duration-300 group-hover:text-[#ff6000]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-300">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="bg-gray-800/40 px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-4xl">
          <SectionHeading eyebrow="FAQ" title="3CX in Sri Lanka - common questions" center />

          <div data-anim="stagger" className="mt-12 space-y-4">
            {FAQS.map(({ q, a }, i) => {
              const open = openFaq === i;
              return (
                <div
                  key={q}
                  className={`group overflow-hidden rounded-lg border bg-gray-800 transition-colors duration-300 ${
                    open ? "border-[#ff6000]/60" : "border-gray-700 hover:border-[#ff6000]/40"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-300 hover:bg-[#ff6000]/[0.06]"
                  >
                    <span className="text-base font-semibold text-white transition-colors duration-300 group-hover:text-[#ff6000]">
                      {q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 flex-shrink-0 text-[#ff6000] transition-transform duration-200 ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {open && (
                    <p className="border-t border-gray-700 px-6 py-5 text-sm leading-relaxed text-gray-300">
                      {a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl rounded-2xl border border-gray-700 bg-gradient-to-br from-gray-800 to-gray-900 p-8 text-center lg:p-14">
          <h2 className="text-3xl font-bold leading-tight text-white md:text-4xl">
            Start your 3CX trial, or let us scope it with you
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-gray-300 md:text-lg">
            Spin up a free instance in minutes, or talk to our unified communications team about
            migrating your existing phone system.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ReferralButton>Try 3CX free</ReferralButton>
            <GhostButton href={`tel:${siteConfig.contact.phone}`}>
              <Phone className="h-4 w-4" />
              {siteConfig.contact.phoneDisplay}
            </GhostButton>
          </div>

          <p className="mt-8 text-sm text-gray-400">
            Prefer email?{" "}
            <a
              href={`mailto:${siteConfig.contact.email}?subject=3CX%20enquiry`}
              className="text-[#ff6000] underline-offset-4 hover:underline"
            >
              {siteConfig.contact.email}
            </a>
          </p>
        </div>
      </section>

      {/* <ContactUs />
      <Footer /> */}
    </div>
  );
};

export default ThreeCX;

/* ==========================================================================
   EMAIL SIGNATURE SNIPPET (not rendered - reference for the marketing team)
   --------------------------------------------------------------------------
   Paste into Outlook / Gmail signature editors as HTML, replacing the referral
   URL with the same value as REFERRAL_URL above. Keep the tracking link intact
   so the lead is attributed to FIT in the 3CX Partner Portal.

   <table cellpadding="0" cellspacing="0" style="font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#333;">
     <tr>
       <td style="padding-right:12px;border-right:2px solid #ff6000;">
         <a href="https://fentonsit.lk/3cx">
           <!-- Swap for 3cx-partner-badge.png once the badge is downloaded. -->
           <img src="https://fentonsit.lk/3cx/3CX_logo.svg.webp"
                alt="3CX Partner" width="100" style="display:block;border:0;">
         </a>
       </td>
       <td style="padding-left:12px;">
         <strong>Fentons Information Technology</strong><br>
         Authorised 3CX Partner &mdash; Sri Lanka<br>
         <a href="https://www.3cx.com/?referrer=REPLACE_WITH_FIT_REFERRAL_ID"
            style="color:#ff6000;text-decoration:none;">Try 3CX free &rsaquo;</a>
       </td>
     </tr>
   </table>
   ========================================================================== */

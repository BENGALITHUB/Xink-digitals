export type ServicePageIcon =
  | "Search"
  | "Palette"
  | "UserRound"
  | "DatabaseBackup"
  | "Compass"
  | "Megaphone";

export interface ServicePage {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  intro: string;
  metaDescription: string;
  keywords: string[];
  color: string;
  iconName: ServicePageIcon;
  whoFor: string[];
  deliverables: string[];
  process: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
}

export const servicePages: ServicePage[] = [
  {
    slug: "website-audit",
    number: "01",
    title: "Website Audit",
    shortTitle: "Website Audit",
    tagline:
      "A clear, prioritised review of what is slowing your website down, hurting rankings, or losing enquiries.",
    intro:
      "We review your site the way a search engine, a first-time visitor, and a security scanner would. You get a plain-language report covering technical health, speed, SEO, content, conversion flow and security basics, ranked by impact so you know exactly what to fix first.",
    metaDescription:
      "Professional website audit covering technical SEO, Core Web Vitals, UX, conversion flow, and security basics, with a prioritised fix list.",
    keywords: ["Website Audit", "SEO Audit", "Technical SEO Audit", "Core Web Vitals Audit", "Website Audit Kolkata"],
    color: "#62D9F5",
    iconName: "Search",
    whoFor: [
      "Businesses whose website traffic or enquiries have dropped",
      "Teams planning a redesign who want to know what to keep",
      "Owners who are unsure whether their site is helping or hurting sales",
    ],
    deliverables: [
      "Technical SEO & crawlability review",
      "Page speed & Core Web Vitals analysis",
      "Mobile usability & accessibility checks",
      "Content, metadata & on-page SEO review",
      "Conversion flow & enquiry path review",
      "Security, SSL & plugin/update hygiene check",
      "Prioritised action plan with effort vs. impact",
    ],
    process: [
      { title: "Discovery", desc: "We learn your goals, audience and the pages that matter most to your business." },
      { title: "Crawl & test", desc: "We crawl the site, run speed and mobile tests, and review analytics and Search Console where access is shared." },
      { title: "Report", desc: "You receive a clear report with every issue explained and ranked by impact." },
      { title: "Walkthrough", desc: "We walk you through the findings and can implement the fixes if you want us to." },
    ],
    faqs: [
      { q: "Do you need access to my website?", a: "Not for the initial audit. Read-only access to Google Analytics and Search Console helps us go deeper, but it is optional." },
      { q: "Will the audit fix the problems?", a: "The audit identifies and prioritises issues. Fixing them is a separate, scoped piece of work that we are happy to quote for." },
    ],
  },
  {
    slug: "digital-branding",
    number: "02",
    title: "Digital Branding",
    shortTitle: "Digital Branding",
    tagline:
      "A consistent, recognisable brand across your website, social channels, ads and everywhere customers find you online.",
    intro:
      "Digital branding is how your business looks, sounds and feels online. We define your positioning and voice, then build the visual identity and templates that keep every touchpoint consistent, from your website and social profiles to ads and email.",
    metaDescription:
      "Digital branding services: brand positioning, visual identity, voice guidelines, and social and web templates for a consistent online presence.",
    keywords: ["Digital Branding", "Brand Identity Design", "Online Branding Agency", "Brand Guidelines", "Branding Agency Kolkata"],
    color: "#754BFF",
    iconName: "Palette",
    whoFor: [
      "New businesses launching online for the first time",
      "Established brands that look inconsistent across channels",
      "Companies repositioning for a new market or audience",
    ],
    deliverables: [
      "Brand positioning & messaging framework",
      "Tone of voice guidelines",
      "Logo, colour palette & typography system",
      "Social media profile & post templates",
      "Website and ad creative style guide",
      "Brand guidelines document for your team",
    ],
    process: [
      { title: "Discover", desc: "Workshops and research into your audience, competitors and what makes you different." },
      { title: "Define", desc: "We agree your positioning, personality and messaging before any design begins." },
      { title: "Design", desc: "We create the identity system and test it across real digital touchpoints." },
      { title: "Deploy", desc: "We hand over guidelines and templates and help roll the brand out across channels." },
    ],
    faqs: [
      { q: "Can you refresh our brand instead of starting over?", a: "Yes. Many projects are refreshes that keep the recognisable parts of your brand and modernise the rest." },
      { q: "Do we own the final files?", a: "Yes. You receive full source files and ownership of the final brand assets." },
    ],
  },
  {
    slug: "persona-branding",
    number: "03",
    title: "Persona Branding",
    shortTitle: "Persona Branding",
    tagline:
      "Build a personal brand that makes founders, leaders and professionals visible, trusted and remembered.",
    intro:
      "People trust people. Persona branding shapes how you are seen online as a founder, executive, consultant or creator. We clarify your expertise and story, then build the profiles, content and presence that turn your name into an asset for you and your business.",
    metaDescription:
      "Persona and personal branding for founders, executives and professionals: positioning, LinkedIn optimisation, content strategy and thought leadership.",
    keywords: ["Persona Branding", "Personal Branding", "Founder Branding", "LinkedIn Personal Branding", "Thought Leadership"],
    color: "#FF8CD5",
    iconName: "UserRound",
    whoFor: [
      "Founders and CEOs who want to lead their company's story",
      "Consultants, coaches and specialists who sell their expertise",
      "Professionals preparing for a career move or public role",
    ],
    deliverables: [
      "Personal positioning & story development",
      "LinkedIn and social profile optimisation",
      "Professional bio, headline & about copy",
      "Content pillars & posting calendar",
      "Ghostwritten posts & articles",
      "Personal website or landing page (optional)",
    ],
    process: [
      { title: "Interview", desc: "We get to know your experience, opinions and goals in a structured session." },
      { title: "Position", desc: "We define what you want to be known for and who you want to reach." },
      { title: "Build", desc: "We optimise your profiles and create a content plan in your voice." },
      { title: "Grow", desc: "We help you publish consistently and refine based on what resonates." },
    ],
    faqs: [
      { q: "Will the content sound like me?", a: "Yes. Everything is based on interviews with you and approved by you before it is published." },
      { q: "How much of my time does it take?", a: "Typically a short monthly interview plus review time. We handle the writing and planning." },
    ],
  },
  {
    slug: "data-recovery",
    number: "04",
    title: "Data Recovery",
    shortTitle: "Data Recovery",
    tagline:
      "Get back hacked websites, lost accounts and deleted digital assets, then protect them so it does not happen again.",
    intro:
      "Losing access to your website, social pages or business data can stop your business overnight. We help recover hacked or broken websites, restore content from backups, and work through official recovery channels for social media and business profiles. Then we put backups and access controls in place to prevent repeat incidents.",
    metaDescription:
      "Digital data recovery: hacked website cleanup and restoration, lost social media and business profile recovery, backup restoration, and prevention.",
    keywords: ["Website Recovery", "Hacked Website Repair", "Social Media Account Recovery", "Data Recovery Services", "Website Backup Restore"],
    color: "#FF6575",
    iconName: "DatabaseBackup",
    whoFor: [
      "Businesses whose website has been hacked, defaced or taken offline",
      "Brands locked out of social media pages or ad accounts",
      "Teams that have lost website content, files or analytics data",
    ],
    deliverables: [
      "Hacked website cleanup & malware removal",
      "Website restoration from backups or archives",
      "Social media & business profile recovery support",
      "Domain, hosting & email access recovery guidance",
      "Automated backup setup",
      "Access audit, two-factor authentication & security hardening",
    ],
    process: [
      { title: "Assess", desc: "We review what has been lost or compromised and what recovery options exist." },
      { title: "Contain", desc: "We secure what is still accessible to stop further damage." },
      { title: "Recover", desc: "We restore sites and data and work through official platform recovery processes." },
      { title: "Protect", desc: "We set up backups, access controls and monitoring to reduce future risk." },
    ],
    faqs: [
      { q: "Can you guarantee recovery?", a: "No honest provider can. Recovery depends on backups, platform policies and the situation. We will tell you upfront what is realistic." },
      { q: "Do you recover data from physical hard drives?", a: "Our focus is websites, online accounts and digital business assets. For physically damaged drives we can refer you to a specialist lab." },
    ],
  },
  {
    slug: "seo-aeo",
    number: "05",
    title: "SEO / AEO",
    shortTitle: "SEO / AEO",
    tagline:
      "Be found on Google and cited by AI answer engines like ChatGPT, Gemini and Perplexity.",
    intro:
      "Search is changing. Customers still use Google, but more of them now ask AI assistants for answers. Search Engine Optimisation (SEO) helps you rank in traditional results. Answer Engine Optimisation (AEO) structures your content so AI tools can understand, trust and cite it. We do both together.",
    metaDescription:
      "SEO and AEO services: technical SEO, keyword strategy, content, local SEO, structured data, and answer engine optimisation for AI search visibility.",
    keywords: ["SEO Services", "AEO", "Answer Engine Optimization", "AI Search Optimization", "SEO Agency Kolkata"],
    color: "#C9F36D",
    iconName: "Compass",
    whoFor: [
      "Businesses that want more organic leads without paying per click",
      "Brands that are invisible in AI-generated answers",
      "Local businesses competing in Google Maps and local search",
    ],
    deliverables: [
      "Technical SEO fixes & site structure",
      "Keyword & question research",
      "On-page optimisation & content briefs",
      "Structured data (schema) implementation",
      "AEO: FAQ, answer-ready and entity-focused content",
      "Local SEO & Google Business Profile optimisation",
      "Monthly ranking & visibility reporting",
    ],
    process: [
      { title: "Audit", desc: "We benchmark your current rankings, technical health and AI search visibility." },
      { title: "Strategy", desc: "We map the keywords and questions your customers actually search and ask." },
      { title: "Optimise", desc: "We fix technical issues, improve pages and publish answer-ready content." },
      { title: "Measure", desc: "We track rankings, traffic and enquiries and refine every month." },
    ],
    faqs: [
      { q: "What is the difference between SEO and AEO?", a: "SEO targets rankings in search results. AEO targets being the source AI assistants quote in their answers. Both reward clear, trustworthy, well-structured content." },
      { q: "How long does SEO take to work?", a: "SEO builds over months, not days. We agree realistic milestones at the start and report progress monthly." },
    ],
  },
  {
    slug: "pr-promotions",
    number: "06",
    title: "PR Promotions",
    shortTitle: "PR Promotions",
    tagline:
      "Earn media coverage, build credibility and get your story in front of the right audiences.",
    intro:
      "Good PR makes people trust you before they have even visited your website. We shape your story into news-worthy angles, write press releases, pitch to relevant publications and digital media, and amplify coverage across your channels so it keeps working long after it is published.",
    metaDescription:
      "PR promotion services: press releases, media outreach, digital PR, launch campaigns, and coverage amplification to build brand credibility.",
    keywords: ["PR Promotions", "Digital PR", "Press Release Distribution", "Media Outreach", "PR Agency Kolkata"],
    color: "#FFC247",
    iconName: "Megaphone",
    whoFor: [
      "Startups announcing a launch, funding round or milestone",
      "Brands that want third-party credibility and backlinks",
      "Founders building authority in their industry",
    ],
    deliverables: [
      "PR strategy & story angle development",
      "Press release writing & distribution",
      "Targeted media & journalist outreach",
      "Digital PR for authority backlinks",
      "Launch & event promotion campaigns",
      "Coverage amplification across social & web",
      "Coverage reporting",
    ],
    process: [
      { title: "Story", desc: "We find the angles in your news that journalists and audiences will care about." },
      { title: "Prepare", desc: "We write releases, media kits and pitches tailored to each outlet." },
      { title: "Pitch", desc: "We reach out to relevant publications, journalists and platforms." },
      { title: "Amplify", desc: "We share and repurpose coverage to maximise its reach and SEO value." },
    ],
    faqs: [
      { q: "Can you guarantee coverage?", a: "Earned media is decided by editors, so no one can guarantee it. We maximise your chances with strong angles and targeted outreach, and we are clear about which placements are earned and which are paid." },
      { q: "Do you handle paid placements too?", a: "Yes, where it suits your goals. Paid and sponsored placements are always labelled as such in our plans." },
    ],
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((s) => s.slug === slug);
}

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import WaterButton from "@/components/WaterButton";
import ServiceIcon from "@/components/services/ServiceIcon";
import { servicePages, type ServicePage } from "@/data/servicePages";

export default function ServiceDetail({ service }: { service: ServicePage }) {
  const others = servicePages.filter((s) => s.slug !== service.slug);

  return (
    <main className="page-glow pt-32 pb-28 min-h-screen bg-[#FFF9F1] text-[#181329]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#5A4E6B] hover:text-[#181329] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Services</span>
        </Link>

        {/* Header */}
        <div className="page-intro max-w-3xl mb-16">
          <div className="flex items-center gap-3 mb-5">
            <span
              className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{
                backgroundColor: `${service.color}20`,
                color: service.color,
                border: `1px solid ${service.color}40`,
              }}
            >
              <ServiceIcon name={service.iconName} className="w-6 h-6" />
            </span>
            <span className="text-xs font-mono font-bold text-[#6C5F7D]">
              SERVICE {service.number}
            </span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight font-heading">
            {service.title}
          </h1>
          <p className="text-lg sm:text-xl text-[#4A3E56] mt-4 leading-relaxed">
            {service.tagline}
          </p>
          <div className="flex flex-wrap items-center gap-3 mt-8">
            <WaterButton href="/contact#message" tone="purple">
              <span>Enquire about {service.shortTitle}</span>
              <ArrowUpRight className="w-4 h-4" />
            </WaterButton>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Main column */}
          <div className="lg:col-span-8 space-y-14">
            <section>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#754BFF] mb-3">
                <Sparkles className="w-4 h-4" />
                <span>Overview</span>
              </div>
              <p className="text-base sm:text-lg text-[#4A3E56] leading-relaxed">
                {service.intro}
              </p>
            </section>

            <section>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading mb-5">
                Who it&apos;s for
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {service.whoFor.map((item) => (
                  <li
                    key={item}
                    className="p-5 rounded-2xl bg-white border border-[#181329]/10 shadow-xs text-sm text-[#2D2140] leading-relaxed"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading mb-5">
                How we work
              </h2>
              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.process.map((step, i) => (
                  <li
                    key={step.title}
                    className="p-6 rounded-2xl bg-white border border-[#181329]/10 shadow-xs"
                  >
                    <span
                      className="text-xs font-mono font-bold"
                      style={{ color: service.color === "#C9F36D" ? "#5E7A1F" : service.color }}
                    >
                      STEP {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-lg font-bold font-heading mt-1 mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#4A3E56] leading-relaxed">{step.desc}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading mb-5">
                Common questions
              </h2>
              <div className="space-y-3">
                {service.faqs.map((faq) => (
                  <details
                    key={faq.q}
                    className="group p-5 rounded-2xl bg-white border border-[#181329]/10 shadow-xs"
                  >
                    <summary className="cursor-pointer font-bold text-[#181329] list-none flex items-center justify-between gap-4">
                      <span>{faq.q}</span>
                      <span className="text-[#754BFF] transition-transform group-open:rotate-45 text-xl leading-none">
                        +
                      </span>
                    </summary>
                    <p className="text-sm text-[#4A3E56] leading-relaxed mt-3">{faq.a}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28 self-start">
            <div className="p-6 rounded-3xl bg-white border border-[#181329]/10 shadow-sm">
              <p className="text-xs uppercase font-mono tracking-widest text-[#754BFF] font-bold mb-4">
                What&apos;s included
              </p>
              <ul className="space-y-2.5">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#2D2140] font-medium">
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#2D9E64]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-3xl bg-gradient-to-br from-[#754BFF]/10 to-[#FF6575]/10 border border-[#754BFF]/20 shadow-sm">
              <h2 className="text-lg font-bold font-heading mb-2">
                Ready to talk {service.shortTitle}?
              </h2>
              <p className="text-xs text-[#5A4E6B] mb-4 leading-relaxed">
                Tell us what you need and we&apos;ll reply with a scope and next steps, usually within 2–4 business hours.
              </p>
              <WaterButton href="/contact#message" block>
                <span>Send a Message</span>
                <ArrowUpRight className="w-4 h-4" />
              </WaterButton>
            </div>
          </aside>
        </div>

        {/* Other services */}
        <section className="mt-24 pt-12 border-t border-[#181329]/10">
          <p className="text-xs uppercase font-mono tracking-widest text-[#6C5F7D] mb-6 font-bold">
            Explore other services
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {others.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group p-5 rounded-2xl bg-white border border-[#181329]/10 hover:border-[#754BFF]/40 shadow-xs hover:shadow-md transition-all"
              >
                <span
                  className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                  style={{ backgroundColor: `${s.color}20`, color: s.color }}
                >
                  <ServiceIcon name={s.iconName} className="w-4 h-4" />
                </span>
                <span className="font-bold font-heading text-[#181329] group-hover:text-[#754BFF] transition-colors">
                  {s.title}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

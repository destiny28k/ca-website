import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  FileText,
  Receipt,
  ShieldCheck,
} from "lucide-react";

// Swap this for a real photo of the office / team when available
// (drop it in /public and use "/your-photo.jpg").
const HERO_IMAGE =
  "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2000&q=80";

const quickServices = [
  {
    icon: FileText,
    title: "Income Tax",
    text: "ITR filing, tax planning and notice replies.",
  },
  {
    icon: Receipt,
    title: "GST",
    text: "Registration, monthly returns and reconciliation.",
  },
  {
    icon: ShieldCheck,
    title: "Audit & Assurance",
    text: "Statutory, tax and internal audits.",
  },
  {
    icon: Briefcase,
    title: "Business Advisory",
    text: "Company setup, ROC compliance and CFO support.",
  },
];

export function Hero() {
  return (
    <section className="relative">
      {/* Photo + overlay */}
      <div className="relative bg-secondary overflow-hidden">
        <img
          src={HERO_IMAGE}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/90 to-secondary/40" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-40 md:pt-28 md:pb-52">
          <div className="max-w-2xl text-secondary-foreground">
            <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              <BadgeCheck className="w-4 h-4" />
              ICAI Registered Chartered Accountants
            </p>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-balance">
              Expert advice on tax, audit{" "}
              <span className="text-accent">&amp;</span> compliance.
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-secondary-foreground/75 max-w-xl">
              For over 15 years, CA Naresh Patel &amp; Company has helped
              individuals, traders and companies across Thane stay compliant,
              save tax and make confident financial decisions.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link
                href="#get-started-info"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition-colors"
              >
                Book a Consultation
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold border border-secondary-foreground/30 text-secondary-foreground hover:bg-secondary-foreground/10 transition-colors"
              >
                Our Services
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-4 text-secondary-foreground/80">
              <div>
                <span className="text-3xl font-bold text-secondary-foreground">500+</span>
                <span className="ml-2 text-sm">clients served</span>
              </div>
              <div className="hidden sm:block h-8 w-px bg-secondary-foreground/20" />
              <div>
                <span className="text-3xl font-bold text-secondary-foreground">15+</span>
                <span className="ml-2 text-sm">years in practice</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Service cards overlapping the photo */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 md:-mt-28">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-card border border-border rounded-xl shadow-xl overflow-hidden divide-y sm:divide-y-0 divide-border">
          {quickServices.map(({ icon: Icon, title, text }, i) => (
            <Link
              key={title}
              href="#services"
              className={`group relative p-7 hover:bg-muted/50 transition-colors ${
                i > 0 ? "lg:border-l border-border" : ""
              } ${i % 2 === 1 ? "sm:border-l lg:border-l" : ""} ${
                i > 1 ? "sm:border-t lg:border-t-0" : ""
              }`}
            >
              <span className="absolute left-0 top-0 h-1 w-0 bg-accent transition-all duration-300 group-hover:w-full" />
              <div className="flex items-center justify-between">
                <Icon className="w-8 h-8 text-primary" />
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-foreground">{title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                {text}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

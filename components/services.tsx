import { Briefcase, Calculator, Users, Check } from 'lucide-react';

const services = [
  {
    icon: Calculator,
    title: 'Tax Planning & Compliance',
    description: 'Strategic tax planning to minimize liabilities while ensuring full compliance with GST, income tax, and other statutory requirements.',
    features: ['Tax Strategy', 'GST Filing', 'Income Tax Returns', 'Tax Audit', 'RERA Compliance', 'TDS'],
  },
  {
    icon: Briefcase,
    title: 'Audit & Assurance',
    description: 'Statutory and internal audits with detailed financial analysis to strengthen your business controls and processes.',
    features: ['Statutory Audit', 'Internal Audit', 'Financial Review', 'Compliance Check'],
  },
  {
    icon: Users,
    title: 'Financial Advisory',
    description: 'Expert guidance on business expansion, investments, and financial decision-making for sustainable growth.',
    features: ['Business Planning', 'Investment Advisory', 'Cost Optimization'],
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold mb-4">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Comprehensive Accounting Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From tax planning to financial advisory, we deliver complete accounting solutions tailored to your business needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group flex flex-col bg-card border border-border rounded-xl p-6 hover:shadow-lg hover:border-primary transition-all duration-300 cursor-pointer"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary group-hover:text-accent transition-colors" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Features as tags */}
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {service.features.map((feature, idx) => (
                    <span key={idx} className="inline-flex items-center gap-1 px-2.5 py-1 bg-primary/5 border border-primary/10 rounded-md text-xs text-foreground whitespace-nowrap">
                      <Check className="w-3 h-3 text-accent flex-shrink-0" />
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

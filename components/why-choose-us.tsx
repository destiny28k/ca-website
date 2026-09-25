import { Award, Zap, Lock } from 'lucide-react';

const reasons = [
  {
    icon: Award,
    title: 'Expert CA Professionals',
    description: 'Team of highly qualified and experienced chartered accountants with deep industry expertise.',
  },
  {
    icon: Zap,
    title: 'Fast & Efficient',
    description: 'Quick turnaround times without compromising on quality of work and detailed analysis.',
  },
  {
    icon: Lock,
    title: 'Secure & Confidential',
    description: 'Your financial information is handled with utmost confidentiality and security protocols.',
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-choose" className="py-20 md:py-32 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Why Clients Trust CA Naresh Patel & Company
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We are committed to delivering excellence, building trust, and becoming your financial partner for long-term success.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="bg-background border border-border rounded-xl p-8 hover:shadow-lg hover:border-primary transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

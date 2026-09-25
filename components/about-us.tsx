import Link from 'next/link';
import { Users, TrendingUp, Zap } from 'lucide-react';

export function AboutUs() {
  return (
    <section id="about" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left - Image Section */}
          <div className="relative h-96 md:h-full">
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-2xl opacity-20 blur-2xl" />
            <div className="relative bg-gradient-to-br from-primary to-accent rounded-2xl overflow-hidden h-full flex items-center justify-center">
              <div className="text-center text-primary-foreground p-8">
                <div className="text-6xl font-bold mb-4">15+</div>
                <p className="text-xl font-semibold">Years of Excellence</p>
                <p className="text-primary-foreground/80 mt-2">Serving businesses with integrity and expertise</p>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-6">
            <div>
              <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold mb-4">
                About Us
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
              Your Trusted Financial Partner
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed">
              With over 15 years of experience in the accounting industry, CA Naresh Patel & Company has established itself as a trusted partner for businesses of all sizes. Our team of highly qualified chartered accountants and financial experts is dedicated to helping you achieve financial success.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              We believe in building long-term relationships with our clients by delivering exceptional service, innovative solutions, and strategic insights that drive business growth and profitability.
            </p>

            {/* Key Points */}
            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-4">
                <Users className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-foreground">ICAI Registered Members</h4>
                  <p className="text-muted-foreground text-sm">All professionals are registered with Institute of Chartered Accountants of India</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <TrendingUp className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-foreground">Industry Experience</h4>
                  <p className="text-muted-foreground text-sm">Expertise across diverse sectors including technology, manufacturing, and services</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Zap className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-foreground">Technology Enabled</h4>
                  <p className="text-muted-foreground text-sm">Using advanced accounting software and cloud-based solutions</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Link
                href="#get-started-info"
                className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all font-semibold hover:shadow-lg"
              >
                Learn More About Our Team
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

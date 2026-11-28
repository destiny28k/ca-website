import { Mail, Phone, MapPin } from 'lucide-react';

export function ContactInfo() {
  return (
    <section id="get-started-info" className="py-20 md:py-32 bg-secondary text-secondary-foreground overflow-hidden relative">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] -mr-64 -mt-64" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -ml-64 -mb-64" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 md:mb-20">
          <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold mb-4">
            Get Started
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            Connect With Our Experts
          </h2>
          <p className="text-lg text-secondary-foreground/70 max-w-2xl mx-auto">
            Ready to take your business to the next level? Contact us today for a personalized consultation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Email Card */}
          <div className="bg-background/5 backdrop-blur-sm border border-secondary-foreground/10 rounded-2xl p-8 hover:border-accent transition-all duration-300 group">
            <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Mail className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-xl font-bold mb-3">Email Us</h3>
            <p className="text-secondary-foreground/70 mb-6 text-sm">
              Our team usually responds within 24 business hours.
            </p>
            <a 
              href="mailto:nareshca44@gmail.com" 
              className="text-lg font-semibold text-accent hover:underline break-all"
            >
              nareshca44@gmail.com
            </a>
          </div>

          {/* Phone Card */}
          <div className="bg-background/5 backdrop-blur-sm border border-secondary-foreground/10 rounded-2xl p-8 hover:border-accent transition-all duration-300 group">
            <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Phone className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-xl font-bold mb-3">Call Us</h3>
            <p className="text-secondary-foreground/70 mb-6 text-sm">
              Available Monday to Saturday, 10 AM to 6:30 PM.
            </p>
            <div className="space-y-2">
              <a 
                href="tel:+919987045328" 
                className="block text-lg font-semibold text-accent hover:underline"
              >
                +91 99870 45328
              </a>
              <a 
                href="tel:+919869668817" 
                className="block text-lg font-semibold text-accent hover:underline"
              >
                +91 98696 68817
              </a>
            </div>
          </div>

          {/* Address Card */}
          <div className="bg-background/5 backdrop-blur-sm border border-secondary-foreground/10 rounded-2xl p-8 hover:border-accent transition-all duration-300 group">
            <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <MapPin className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-xl font-bold mb-3">Visit Us</h3>
            <p className="text-secondary-foreground/70 mb-4 text-sm">
              Our corporate office is located at:
            </p>
            <address className="not-italic text-lg font-semibold leading-relaxed">
              301, Vighnaharta Arcade, New DP Road,<br />
              Near Spandan Hospital, Katrap,<br />
              Badlapur East, Thane- 421503
            </address>
          </div>
        </div>
      </div>
    </section>
  );
}

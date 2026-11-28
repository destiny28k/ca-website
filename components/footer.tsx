import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Linkedin, Facebook } from "lucide-react";

const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <Link
              href="/"
              className="flex items-center gap-3 hover:opacity-80 transition-opacity"
            >
              <div className="relative w-10 h-10 overflow-hidden">
                <Image
                  src="/ca-logo.png"
                  alt="CA Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-md font-bold text-white whitespace-nowrap">
                CA Naresh Patel & Company
              </span>
            </Link>
            <p className="text-secondary-foreground/70 text-sm leading-relaxed">
              Your trusted partner for comprehensive accounting, tax, and
              financial advisory services.
            </p>
            {/* Social Links */}
            <div className="flex gap-4 pt-4">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-secondary-foreground/10 flex items-center justify-center hover:bg-secondary-foreground/20 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-secondary-foreground/10 flex items-center justify-center hover:bg-secondary-foreground/20 transition-colors"
              >
                <XIcon className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-secondary-foreground/10 flex items-center justify-center hover:bg-secondary-foreground/20 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-4">Services</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="#services"
                  className="text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                >
                  Tax Planning
                </Link>
              </li>
              <li>
                <Link
                  href="#services"
                  className="text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                >
                  Accounting
                </Link>
              </li>
              <li>
                <Link
                  href="#services"
                  className="text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                >
                  Audit & Assurance
                </Link>
              </li>
              <li>
                <Link
                  href="#services"
                  className="text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                >
                  Financial Advisory
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-lg mb-4">Company</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="#about"
                  className="text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="#why-choose"
                  className="text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                >
                  Why Choose Us
                </Link>
              </li>
              <li>
                <Link
                  href="#testimonials"
                  className="text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                >
                  Testimonials
                </Link>
              </li>
              <li>
                <Link
                  href="#get-started-info"
                  className="text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contact Info</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <a
                  href="mailto:nareshca44@gmail.com"
                  className="min-w-0 break-all text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                >
                  nareshca44@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <a
                    href="tel:+919987045328"
                    className="text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                  >
                    +91 99870 45328
                  </a>
                  <a
                    href="tel:+919869668817"
                    className="text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                  >
                    +91 98696 68817
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <address className="text-secondary-foreground/70 not-italic">
                  301, Vighnaharta Arcade, New DP Road,
                  <br />
                  Near Spandan Hospital, Katrap,
                  <br />
                  Badlapur East, Thane- 421503
                </address>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-secondary-foreground/10 my-12" />

        {/* Bottom Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <p className="text-sm text-secondary-foreground/70">
            © {currentYear} CA Naresh Patel & Company. All rights reserved.
          </p>
          <div className="flex gap-6 justify-start md:justify-end text-sm">
            <Link
              href="/privacy-policy"
              className="text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="/disclaimer"
              className="text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
            >
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

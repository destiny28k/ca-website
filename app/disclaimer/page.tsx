import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';

export default function Disclaimer() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-32 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8">Disclaimer</h1>
        <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-muted-foreground">
          <p>Effective Date: April 5, 2026</p>
          
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">1. General Information</h2>
            <p>
              The information provided by CA Naresh Patel & Company on this website is for general informational purposes only. All information is provided in good faith; however, we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the site.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">2. Professional Advice Disclaimer</h2>
            <p>
              The Site cannot and does not contain professional financial or tax advice. The financial and tax information is provided for general informational and educational purposes only and is not a substitute for professional advice.
            </p>
            <p>
              Before taking any actions based upon such information, we encourage you to consult with the appropriate professionals. The use or reliance of any information contained on this Site is solely at your own risk.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">3. External Links Disclaimer</h2>
            <p>
              The Site may contain links to other websites or content belonging to or originating from third parties. Such external links are not investigated, monitored, or checked for accuracy, adequacy, validity, reliability, availability, or completeness by us.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">4. No Client-Practitioner Relationship</h2>
            <p>
              Accessing this website or communicating with us via email or contact form does not create a client-practitioner relationship between you and CA Naresh Patel & Company. Such a relationship is only established after a formal engagement letter is signed by both parties.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">5. ICAI Notice</h2>
            <p>
              This website is intended to provide information and is not an advertisement or solicitations for work. All professionals associated with this firm are members of the Institute of Chartered Accountants of India (ICAI) and comply with its professional ethics and guidelines.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">6. Contact Us</h2>
            <p>
              If you require further information or have any questions about this disclaimer, please contact us at nareshca44@gmail.com.
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  );
}

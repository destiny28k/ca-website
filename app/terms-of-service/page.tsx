import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';

export default function TermsOfService() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-32 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8">Terms and Conditions</h1>
        <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-muted-foreground">
          <p>Effective Date: April 5, 2026</p>
          
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">1. Acceptance of Terms</h2>
            <p>
              By accessing or using our services, you agree to be bound by these Terms and Conditions. These terms apply to all visitors, users, and others who access or use our services.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">2. Professional Services</h2>
            <p>
              Our services are provided by qualified Chartered Accountants and are subject to the rules and regulations of the Institute of Chartered Accountants of India (ICAI). Each engagement is subject to a separate Letter of Engagement which defines the scope of work.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">3. User Obligations</h2>
            <p>
              You are responsible for ensuring the accuracy and completeness of all information provided to us for the performance of our services. We shall not be liable for any errors or omissions resulting from incorrect or incomplete information supplied by the client.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">4. Limitation of Liability</h2>
            <p>
              In no event shall CA Naresh Patel & Company be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the website or our services.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">5. Governing Law</h2>
            <p>
              These Terms and Conditions shall be governed by and construed in accordance with the laws of India, and any disputes relating to these terms will be subject to the exclusive jurisdiction of the courts in India.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">6. Contact Information</h2>
            <p>
              For any questions regarding these terms, please contact us at nareshca44@gmail.com.
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  );
}

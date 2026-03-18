import React from "react";
import { HeaderNav } from "@/components/marketing/HeaderNav";
import { Footer } from "@/components/marketing/Footer";

export const metadata = {
  title: "Privacy Policy | Pulse CRM",
  description: "How Pulse CRM collects, uses, and protects your data.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#050505] text-slate-900 dark:text-slate-100 font-sans antialiased">
      <HeaderNav />
      
      <main className="pt-40 pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">Privacy Policy</h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium">Last updated: March 18, 2026</p>
          </div>

          <div className="space-y-8 prose prose-slate dark:prose-invert max-w-none">
            <section>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg font-medium">
                At Pulse Technologies, Inc. ("Pulse", "we", "us", or "our"), we respect your privacy and are committed to protecting the personal information you share with us. This Privacy Policy outlines our data practices when you use our Customer Relationship Management platform and website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold tracking-tight mb-4">1. Information We Collect</h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                We collect information to provide better services to our users. The types of information we collect include:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-600 dark:text-slate-300">
                <li><strong>Account Information:</strong> Name, email address, company name, and billing details when you register for an account.</li>
                <li><strong>Customer Data:</strong> Contacts, deals, notes, and pipeline data that you voluntarily input into the Pulse CRM.</li>
                <li><strong>Usage Data:</strong> Information about how you interact with our platform, including log files, IP addresses, browser types, and device information.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold tracking-tight mb-4">2. How We Use Your Information</h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                We use the collected information for various purposes, including:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-600 dark:text-slate-300">
                <li>Providing, maintaining, and improving the Pulse platform.</li>
                <li>Processing transactions and sending related information, including confirmations and invoices.</li>
                <li>Providing customer support and responding to technical inquiries.</li>
                <li>Analyzing usage patterns to optimize user experience and platform speed.</li>
                <li>Detecting, preventing, and addressing technical issues or fraudulent activity.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold tracking-tight mb-4">3. Data Sharing and Disclosure</h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                We do not sell your personal data or your customers' data to third parties. We may share information with trusted third-party vendors, consultants, and service providers who need access to such information to carry out work on our behalf (e.g., payment processors, hosting providers like Supabase and Vercel). These third parties are strictly bound by confidentiality agreements.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold tracking-tight mb-4">4. Data Security</h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                We implement industry-standard security measures, including encryption in transit and at rest, to protect your personal information and CRM data from unauthorized access, use, or disclosure. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee its absolute security.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold tracking-tight mb-4">5. Your Data Rights</h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                Depending on your location (e.g., under GDPR or CCPA), you may have the right to access, correct, delete, or restrict the use of your personal information. You can manage your data directly within the Pulse app settings, or contact us at legal@pulsecrm.com to exercise these rights.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold tracking-tight mb-4">6. Contact Us</h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                If you have any questions about this Privacy Policy or our data practices, please contact us at:<br/><br/>
                <strong>Pulse Technologies, Inc.</strong><br/>
                Email: privacy@pulsecrm.com<br/>
                Address: 123 Edge Node Way, San Francisco, CA 94105
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
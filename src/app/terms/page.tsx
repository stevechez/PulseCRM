import React from "react";
import { HeaderNav } from "@/components/marketing/HeaderNav";
import { Footer } from "@/components/marketing/Footer";

export const metadata = {
  title: "Terms of Service | Pulse CRM",
  description: "Terms of Service and User Agreement for Pulse CRM.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#050505] text-slate-900 dark:text-slate-100 font-sans antialiased">
      <HeaderNav />
      
      <main className="pt-40 pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">Terms of Service</h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium">Last updated: March 18, 2026</p>
          </div>

          <div className="space-y-8 prose prose-slate dark:prose-invert max-w-none">
            <section>
              <h2 className="text-2xl font-bold tracking-tight mb-4">1. Acceptance of Terms</h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                By accessing and using the Pulse CRM platform ("Service"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our Service. Pulse Technologies, Inc. ("Pulse", "we", "us", or "our") reserves the right to update or modify these terms at any time without prior notice.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold tracking-tight mb-4">2. Description of Service</h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                Pulse provides a cloud-based Customer Relationship Management (CRM) platform designed to help businesses manage sales pipelines, contacts, and forecasting. The Service includes all software, data, text, images, sounds, video, and content made available through the platform.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold tracking-tight mb-4">3. User Accounts & Security</h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                You are responsible for maintaining the security of your account and password. Pulse cannot and will not be liable for any loss or damage from your failure to comply with this security obligation. You must notify us immediately upon becoming aware of any breach of security or unauthorized use of your account.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold tracking-tight mb-4">4. Subscriptions and Payment</h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                A valid credit card is required for paying accounts. The Service is billed in advance on a monthly or annual basis and is non-refundable. There will be no refunds or credits for partial months of service, downgrade refunds, or refunds for months unused with an open account.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold tracking-tight mb-4">5. Data and Privacy</h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                Your use of the Service is also governed by our Privacy Policy. You retain all rights to the data you input into the Pulse system. We do not claim ownership over any customer data, but by using the Service, you grant us a license to host, copy, and display your data strictly for the purpose of providing the Service to you.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold tracking-tight mb-4">6. Termination</h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                You are solely responsible for properly canceling your account. An email or phone request to cancel your account is not considered cancellation. You can cancel your account at any time by clicking on the Account Settings link in the global navigation bar. All of your content will be immediately deleted from the Service upon cancellation.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold tracking-tight mb-4">7. Limitation of Liability</h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                You expressly understand and agree that Pulse shall not be liable for any direct, indirect, incidental, special, consequential or exemplary damages, including but not limited to, damages for loss of profits, goodwill, use, data or other intangible losses resulting from the use or the inability to use the service.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
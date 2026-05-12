import { Navbar } from "../../components/layout/Navbar";
import { Footer } from "../../components/layout/Footer";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <div className="pt-32 pb-24 flex-1 container mx-auto px-4 md:px-8 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold font-outfit text-slate-900 dark:text-white mb-8">Terms of Service</h1>
        
        <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-slate-600 dark:text-slate-400">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4 font-outfit">1. Acceptance of Terms</h2>
          <p>By accessing or using the CorporatePair platform, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree to these terms, you may not access or use our services.</p>

          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4 font-outfit">2. Eligibility and Verification</h2>
          <p>CorporatePair is strictly designed for corporate professionals aged 35 and above. You must provide accurate, current, and complete corporate credentials and identity verification documents. We reserve the right to suspend or terminate accounts that fail our strict vetting process.</p>

          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4 font-outfit">3. User Conduct</h2>
          <p>Members are expected to conduct themselves with the highest level of professionalism and respect. Harassment, misrepresentation, or any breach of our community guidelines will result in immediate termination of your premium membership without refund.</p>

          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4 font-outfit">4. Subscription and Billing</h2>
          <p>CorporatePair operates on a premium subscription model. Subscriptions auto-renew unless cancelled at least 24 hours prior to the end of the current billing cycle. All payments are non-refundable except where required by law.</p>
        </div>
      </div>
      <Footer />
    </main>
  );
}

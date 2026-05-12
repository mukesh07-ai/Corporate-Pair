import { Navbar } from "../../components/layout/Navbar";
import { Footer } from "../../components/layout/Footer";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <div className="pt-32 pb-24 flex-1 container mx-auto px-4 md:px-8 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold font-outfit text-slate-900 dark:text-white mb-8">Privacy Policy</h1>
        
        <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-slate-600 dark:text-slate-400">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4 font-outfit">1. Information We Collect</h2>
          <p>We collect information that you provide directly to us when you create an account, verify your identity, or communicate with us. This includes:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Identity and corporate verification documents</li>
            <li>Profile information (photos, preferences, career details)</li>
            <li>Communication records with our Relationship Managers</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4 font-outfit">2. How We Use Your Information</h2>
          <p>We use the information we collect to operate, maintain, and provide you with our elite matchmaking services. Our AI relies on this data to ensure strict compatibility matching and to maintain the integrity of our verified community.</p>

          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4 font-outfit">3. Data Security and Privacy</h2>
          <p>Your privacy is our highest priority. CorporatePair employs military-grade encryption to protect your sensitive documents. We never sell your data to third parties, and your profile is only visible to verified matches or as per your specific privacy settings (e.g., Photo Blur feature).</p>

          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4 font-outfit">4. Contact Us</h2>
          <p>If you have any questions about this Privacy Policy, please contact our Data Protection Officer at privacy@corporatepair.com.</p>
        </div>
      </div>
      <Footer />
    </main>
  );
}

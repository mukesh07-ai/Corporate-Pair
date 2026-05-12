import { Navbar } from "../../components/layout/Navbar";
import { Footer } from "../../components/layout/Footer";
import { FAQ as FAQComponent } from "../../components/marketing/FAQ";

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <div className="pt-16 flex-1">
        <FAQComponent />
      </div>
      <Footer />
    </main>
  );
}

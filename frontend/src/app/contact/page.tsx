import { Navbar } from "../../components/layout/Navbar";
import { Footer } from "../../components/layout/Footer";
import { Contact as ContactComponent } from "../../components/marketing/Contact";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <div className="pt-16 flex-1">
        <ContactComponent />
      </div>
      <Footer />
    </main>
  );
}

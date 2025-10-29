import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ContactForm from "@/components/ContactForm";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <HeroSection />
      <ContactForm />
      
      <footer className="border-t border-border py-8 px-6 text-center text-sm text-muted-foreground">
        <p>© 2025 Owl AI. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Index;

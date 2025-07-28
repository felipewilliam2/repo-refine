import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Destinations } from "@/components/Destinations";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Destinations />
      <ContactForm />
      <Footer />
    </div>
  );
};

export default Index;

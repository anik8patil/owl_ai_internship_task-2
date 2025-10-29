import { Badge } from "@/components/ui/badge";
import { Rocket } from "lucide-react";
import heroImage from "@/assets/hero-sports.jpg";

const HeroSection = () => {
  return (
    <section 
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.8)), url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="container mx-auto px-6 py-32 text-center relative z-10">
        <Badge 
          variant="secondary" 
          className="mb-8 px-6 py-2 text-sm font-medium bg-secondary/80 backdrop-blur-sm border border-border/50 hover:bg-secondary/90 transition-all"
        >
          <Rocket className="w-4 h-4 mr-2" />
          Owl AI just secured 11 Million in funding!
        </Badge>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6 max-w-6xl mx-auto">
          Welcome to the next generation of{" "}
          <span className="text-accent">sports intelligence</span>.
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
          Harnessing AI to revolutionize sports analytics and performance insights
        </p>
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background pointer-events-none" />
    </section>
  );
};

export default HeroSection;

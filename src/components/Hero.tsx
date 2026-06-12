import { Button } from "@/components/ui/button";
import { ArrowRight, Code2, MonitorPlay, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-ocean.png";

const Hero = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative pt-28 pb-20"
    >


      {/* Abstract Glowing Background */}
      <div className="absolute inset-0 -z-10 bg-transparent">
        {/* Deep blue orb */}
        <div className="absolute top-1/4 -left-1/4 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen animate-pulse" style={{ animationDuration: '8s' }} />
        {/* Pink/purple orb */}
        <div className="absolute bottom-1/4 -right-1/4 w-[600px] h-[600px] bg-secondary/20 rounded-full blur-[120px] mix-blend-screen animate-pulse" style={{ animationDuration: '10s' }} />
        {/* Subtle grid overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CiAgPHBhdGggZD0iTTAgMGg0MHY0MEgwVjB6bTIwIDIwaDIwdjIwSDIwaC0yMHYtMjB6IiBmaWxsPSIjZmZmZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPgo8L3N2Zz4=')] opacity-5" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8 animate-fade-in relative">
            <div className="space-y-4">
              {/* Badge */}
              <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-medium text-sm shadow-[0_0_15px_rgba(var(--primary),0.2)]">
                Digital Creative Developer
              </div>
              
              <div className="space-y-2">
                <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-foreground tracking-tight">
                  Halo, saya
                </h1>
                <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold bg-clip-text text-transparent pb-2 bg-[length:300%_100%] animate-aurora-text bg-gradient-to-r from-blue-600 via-fuchsia-500 to-teal-400 dark:from-primary dark:via-secondary dark:to-accent">
                  Agusta Aldhi
                </h2>
              </div>
              
              <p className="text-muted-foreground text-lg md:text-xl font-medium flex items-center gap-3 flex-wrap">
                <span>Web</span>
                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50" />
                <span>UI/UX</span>
                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50" />
                <span>Backend</span>
                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50" />
                <span>Frontend</span>
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <Button
                size="lg"
                onClick={() => scrollToSection("#projects")}
                className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity duration-300 shadow-[0_0_20px_rgba(var(--primary),0.3)] text-white rounded-full px-8 h-12"
              >
                View Projects <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection("#contact")}
                className="rounded-full border-foreground/20 text-foreground hover:bg-white/5 transition-colors duration-300 px-8 h-12"
              >
                Contact Me
              </Button>
            </div>

            {/* Skill tags like the image */}
            <div className="flex flex-wrap gap-3 pt-6">
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm font-medium backdrop-blur-md">
                <Code2 className="w-4 h-4 text-primary" />
                Web Dev
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm font-medium backdrop-blur-md">
                <MonitorPlay className="w-4 h-4 text-secondary" />
                UI/UX Design
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm font-medium backdrop-blur-md">
                <Sparkles className="w-4 h-4 text-accent" />
                Frontend
              </div>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative animate-fade-in flex justify-center mt-12 lg:mt-0 lg:justify-center">
            <div className="relative w-[260px] h-[350px] sm:w-[300px] sm:h-[400px] md:w-[400px] md:h-[500px]">
              {/* Glowing shadow behind */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-[2rem] blur-[60px] opacity-30 animate-pulse" style={{ animationDuration: '4s' }} />
              
              {/* Card Container */ }
              <div className="relative w-full h-full rotate-3 hover:rotate-0 transition-transform duration-500 group shadow-2xl rounded-[2rem] overflow-hidden border border-white/20">
                <img
                  src={heroImage}
                  alt="Agusta Aldhi Portrait"
                  className="w-full h-full object-cover grayscale opacity-90 transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
                />
                
                {/* Overlay lighting effects */}
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 via-transparent to-secondary/30 pointer-events-none mix-blend-overlay" />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background via-background/40 to-transparent pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, Code, Palette, Zap } from "lucide-react";

interface HeroProps {
  onNavigate: (section: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const [typedText, setTypedText] = useState("");
  const fullText = "Full-Stack Web Developer";

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              Hi, I'm <span className="text-primary font-extrabold">David</span>
            </h1>
            <div className="text-xl md:text-2xl text-muted-foreground font-mono h-8">

              {typedText}<span className="animate-pulse">|</span>
            </div>
          </div>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            With <span className="font-semibold text-primary">7 years of experience</span> crafting 
            beautiful, responsive, and user-friendly websites. I specialize in HTML, CSS, and 
            full-stack development, delivering premium digital solutions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">

            <Button 
              size="lg" 
              className="px-8 py-6 text-lg"
              onClick={() => onNavigate("projects")}
              data-testid="button-view-work"

            >
              <Palette className="mr-2 h-5 w-5" />
              View My Work
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="px-8 py-6 text-lg"
              onClick={() => onNavigate("contact")}
              data-testid="button-get-in-touch"

            >
              <Zap className="mr-2 h-5 w-5" />
              Get In Touch
            </Button>
          </div>

<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <div className="flex flex-col items-center space-y-2 p-6 rounded-lg hover-elevate">
              <Code className="h-8 w-8 text-primary" />
              <h3 className="font-semibold">Clean Code</h3>
              <p className="text-sm text-muted-foreground text-center">
                Writing maintainable, semantic HTML & CSS
              </p>
            </div>
            <div className="flex flex-col items-center space-y-2 p-6 rounded-lg hover-elevate">
              <Palette className="h-8 w-8 text-primary" />
              <h3 className="font-semibold">Modern Design</h3>
              <p className="text-sm text-muted-foreground text-center">
                Contemporary layouts with smooth animations
              </p>
            </div>
            <div className="flex flex-col items-center space-y-2 p-6 rounded-lg hover-elevate">

              <Zap className="h-8 w-8 text-primary" />
              <h3 className="font-semibold">Performance</h3>
              <p className="text-sm text-muted-foreground text-center">
                Optimized, fast-loading user experiences
              </p>
            </div>
          </div>
        </div>

<button
          onClick={() => onNavigate("about")}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
          data-testid="button-scroll-down"

        >
          <ChevronDown className="h-6 w-6 text-muted-foreground" />
        </button>
      </div>
    </section>
  );
}


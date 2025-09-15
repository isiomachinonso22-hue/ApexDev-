import { useState, useEffect } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";

// Import components
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactForm from "@/components/ContactForm";
import AdminPanel from "@/components/AdminPanel";

function App() {
  const [showAdminPanel, setShowAdminPanel] = useState(false);

const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      // For home, scroll to top
      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  // Set default dark mode
  useEffect(() => {
    if (!localStorage.getItem("theme")) {
      localStorage.setItem("theme", "dark");

document.documentElement.classList.add("dark");
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background text-foreground">
          <Header 
            onNavigate={scrollToSection}
            onAdminClick={() => setShowAdminPanel(true)}
          />

          <main>
            {/* Hero Section */}
            <Hero onNavigate={scrollToSection} />

            {/* About Section */}
            <AboutSection />

            {/* Projects Section */}
            <ProjectsSection />

            {/* Contact Section */}
            <ContactForm />
          </main>

          {/* Footer */}
          <footer className="bg-muted/30 border-t py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto text-center">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <div className="font-bold text-xl">

                 <span 
          className="text-primary">Apex</span>Dev
                  </div>
                </div>
                <p className="text-muted-foreground mb-4">
                  Building premium web solutions with 7 years of expertise
                </p>
                <p className="text-sm text-muted-foreground">
                  © 2025 ApexDev. All rights reserved. | David - Full-Stack Web Developer
                </p>
              </div>
            </div>
          </footer>

          {/* Admin Panel */}
          <AdminPanel 
            isOpen={showAdminPanel}
            onClose={() => setShowAdminPanel(false)}
          />

          <Toaster />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;


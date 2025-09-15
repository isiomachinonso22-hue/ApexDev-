import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "./ThemeToggle";
import logoImage from "@assets/generated_images/ApexDev_logo_design_c96f7b8e.png";

interface HeaderProps {
  onNavigate: (section: string) => void;
  onAdminClick: () => void;
}

export default function Header({ onNavigate, onAdminClick }: HeaderProps) 
{
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", section: "home" },
    { label: "About", section: "about" },
    { label: "Projects", section: "projects" },
    { label: "Contact", section: "contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src={logoImage} 
              alt="ApexDev Logo" 
              className="h-10 w-auto"
              data-testid="img-logo"
            />
            <div className="font-bold
 text-xl">

              <span className="text-primary">Apex</span>Dev
            </div>
          </div>

         {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.section}
                onClick={() => onNavigate(item.section)}
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors hover-elevate px-3 py-2 rounded-md"
                data-testid={`button-nav-${item.section}`}
              >

              {item.label}
              </button>
            ))}
            <Button
              variant="outline"
              size="sm"
              onClick={onAdminClick}
              className="ml-4"
              data-testid="button-admin-access"

             >
              Admin
            </Button>
            <ThemeToggle />
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"

            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t bg-background/95 backdrop-blur">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.section}
                  onClick={() =>  {

onNavigate(item.section)

setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-foreground/80 hover:text-foreground hover-elevate rounded-md"
                  data-testid={`button-mobile-nav-${item.section}`}


                >
                  {item.label}
                </button>
              ))}
              <Button
                variant="outline"
                className="w-full mt-4"
                onClick={() => {
                  onAdminClick();

setMobileMenuOpen(false);
                }}
                data-testid="button-mobile-admin"

               >
                Admin Access
              </Button>
            </div>
          </div>

        )}
      </div>
    </header>
  );
}

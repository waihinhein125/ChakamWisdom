import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useScroll } from "@/hooks/use-scroll";
import { cn } from "@/lib/utils";
import { Menu } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const scrolled = useScroll();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        scrolled ? "glass py-4" : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 z-10 relative">
          <img src="/logo.jpg" alt="Chakam Wisdom logo" className="h-10 w-10 rounded-full object-cover" />
          <span className="font-serif font-semibold text-xl tracking-tight text-foreground">
            Chakam Wisdom
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Services</a>
          <a href="#why-us" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Why Choose Us</a>
          <a href="#process" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Our Process</a>
          <a href="#gallery" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Gallery</a>
          <Link href="/staff" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Staff</Link>
          <Button asChild variant="default" size="sm" className="ml-4">
            <a href="#contact">Request Consultation</a>
          </Button>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden z-10 relative p-2 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <Menu className="h-6 w-6" strokeWidth={1.5} />
        </button>

        {/* Mobile Nav */}
        <div className={cn(
          "fixed inset-0 bg-background/95 backdrop-blur-md z-0 flex flex-col items-center justify-center gap-8 transition-transform duration-300 md:hidden",
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}>
          <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-serif text-foreground">Services</a>
          <a href="#why-us" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-serif text-foreground">Why Choose Us</a>
          <a href="#process" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-serif text-foreground">Our Process</a>
          <a href="#gallery" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-serif text-foreground">Gallery</a>
          <Link href="/staff" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-serif text-foreground">Staff</Link>
          <Button asChild size="lg" className="mt-4" onClick={() => setMobileMenuOpen(false)}>
            <a href="#contact">Request Consultation</a>
          </Button>
        </div>
      </div>
    </header>
  );
}

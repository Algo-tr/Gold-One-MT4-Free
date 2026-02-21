"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X, Coins } from "lucide-react";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "Features", href: "#features" },
  { name: "Documentation", href: "#documentation" },
  { name: "FAQ", href: "#faq" },
  { name: "Pricing", href: "#pricing" },
  { name: "Contact", href: "#contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#home");
            }}
            className="flex items-center gap-2 group"
          >
            <div className="relative w-10 h-10 flex items-center justify-center">
              <Coins className="w-8 h-8 text-gold-500 group-hover:text-gold-400 transition-colors" />
              <div className="absolute inset-0 bg-gold-500/20 rounded-full blur-xl group-hover:bg-gold-400/30 transition-all" />
            </div>
            <span className="text-xl font-bold text-navy-900">
              Gold<span className="text-gold-500">One</span> MT4
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className="px-4 py-2 text-sm font-medium text-navy-800 hover:text-gold-600 transition-colors relative group"
              >
                {item.name}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gold-500 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="https://infinityalgoacademy.net/item/gold-one-mt4-free-download/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" className="border-gold-500 text-gold-600 hover:bg-gold-50">
                Free Download
              </Button>
            </a>
            <a
              href="https://infinityalgoacademy.net/checkout/?fct_cart_hash=cf75fe51160b7ecd43e2e0a234909671"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="gold-gradient text-white hover:opacity-90 shadow-lg shadow-gold-500/30">
                Buy Now - $75
              </Button>
            </a>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6 text-navy-900" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[350px] bg-white">
              <div className="flex flex-col h-full pt-8">
                <nav className="flex flex-col gap-2">
                  {navItems.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.href);
                      }}
                      className="px-4 py-3 text-base font-medium text-navy-800 hover:text-gold-600 hover:bg-gold-50 rounded-lg transition-colors"
                    >
                      {item.name}
                    </a>
                  ))}
                </nav>
                <div className="mt-auto flex flex-col gap-3 pb-8">
                  <a
                    href="https://infinityalgoacademy.net/item/gold-one-mt4-free-download/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" className="w-full border-gold-500 text-gold-600 hover:bg-gold-50">
                      Free Download
                    </Button>
                  </a>
                  <a
                    href="https://infinityalgoacademy.net/checkout/?fct_cart_hash=cf75fe51160b7ecd43e2e0a234909671"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button className="w-full gold-gradient text-white hover:opacity-90">
                      Buy Now - $75
                    </Button>
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

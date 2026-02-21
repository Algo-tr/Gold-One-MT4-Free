"use client";

import { Coins, Heart, ExternalLink } from "lucide-react";

const footerLinks = {
  product: [
    { name: "Features", href: "#features" },
    { name: "Documentation", href: "#documentation" },
    { name: "FAQ", href: "#faq" },
    { name: "Pricing", href: "#pricing" },
  ],
  resources: [
    { name: "Free Download", href: "https://infinityalgoacademy.net/item/gold-one-mt4-free-download/", external: true },
    { name: "GitHub Repository", href: "https://github.com/Algo-tr/Gold-One-MT4-Free", external: true },
    { name: "Support Center", href: "#contact" },
  ],
  company: [
    { name: "About Us", href: "https://infinityalgoacademy.net", external: true },
    { name: "Contact", href: "#contact" },
    { name: "Privacy Policy", href: "https://infinityalgoacademy.net", external: true },
    { name: "Terms of Service", href: "https://infinityalgoacademy.net", external: true },
  ],
};

export default function Footer() {
  const scrollToSection = (href: string) => {
    if (href.startsWith("#")) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="bg-gradient-to-b from-navy-900 to-navy-950 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection("#home"); }} className="flex items-center gap-2 mb-4">
              <div className="relative w-10 h-10 flex items-center justify-center">
                <Coins className="w-8 h-8 text-gold-500" />
                <div className="absolute inset-0 bg-gold-500/20 rounded-full blur-xl" />
              </div>
              <span className="text-xl font-bold text-white">
                Gold<span className="text-gold-500">One</span> MT4
              </span>
            </a>
            <p className="text-navy-300 text-sm leading-relaxed mb-6">
              Professional gold trading indicator for MetaTrader 4. 
              Over 20 years of experience in Forex market.
            </p>
            <div className="flex items-center gap-2 text-sm text-navy-400">
              <span>A product by</span>
              <a 
                href="https://infinityalgoacademy.net" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gold-400 hover:text-gold-300 transition-colors"
              >
                InfinityAlgo Academy
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Product</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-navy-300 hover:text-gold-400 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    onClick={link.external ? undefined : (e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-navy-300 hover:text-gold-400 transition-colors text-sm flex items-center gap-1"
                  >
                    {link.name}
                    {link.external && <ExternalLink className="w-3 h-3" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    onClick={link.external ? undefined : (e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-navy-300 hover:text-gold-400 transition-colors text-sm flex items-center gap-1"
                  >
                    {link.name}
                    {link.external && <ExternalLink className="w-3 h-3" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-navy-800">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-navy-400 text-sm">
              © {new Date().getFullYear()} InfinityAlgo Academy. All rights reserved.
            </p>
            <div className="flex items-center gap-1 text-sm text-navy-400">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500 fill-red-500" />
              <span>for gold traders worldwide</span>
            </div>
          </div>
        </div>
      </div>

      {/* Risk Disclaimer */}
      <div className="bg-navy-950/50">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
          <p className="text-xs text-navy-500 text-center leading-relaxed">
            <strong>Risk Disclaimer:</strong> Trading forex and other leveraged products carries a high level of risk and may not be suitable for all investors. 
            Past performance is not indicative of future results. The high degree of leverage can work against you as well as for you. 
            Before deciding to trade, you should carefully consider your investment objectives, level of experience, and risk appetite. 
            Gold One MT4 is a trading tool and does not guarantee profits.
          </p>
        </div>
      </div>
    </footer>
  );
}

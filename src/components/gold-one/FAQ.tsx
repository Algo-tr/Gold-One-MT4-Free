"use client";

import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HelpCircle, Search } from "lucide-react";
import { useState } from "react";

const faqCategories = [
  {
    category: "General Questions",
    questions: [
      {
        q: "What is Gold One MT4?",
        a: "Gold One MT4 is a professional trading indicator designed specifically for trading gold (XAUUSD) on the MetaTrader 4 platform. It uses advanced algorithms developed over 20+ years of experience in the Forex market to provide accurate entry and exit signals for gold trading."
      },
      {
        q: "How does Gold One MT4 work?",
        a: "The indicator analyzes multiple factors including price action, support and resistance levels, trend direction, market volatility, and volume patterns. It then generates clear buy and sell signals with suggested entry points, stop loss, and take profit levels. The algorithm is optimized specifically for gold's unique market behavior."
      },
      {
        q: "Is Gold One MT4 suitable for beginners?",
        a: "Absolutely! Gold One MT4 is designed for traders of all experience levels. Beginners appreciate the clear visual signals and built-in risk management, while experienced traders value the advanced analysis and customizable parameters. We also provide comprehensive documentation and support to help you get started."
      },
      {
        q: "What makes Gold One MT4 different from other indicators?",
        a: "Gold One MT4 is specifically optimized for gold trading, unlike generic indicators that try to work on all instruments. Our 20+ years of gold trading experience is built into the algorithm. We also provide full source code, lifetime updates, and dedicated support - features rarely offered by other indicator providers."
      }
    ]
  },
  {
    category: "Trading & Performance",
    questions: [
      {
        q: "What is the minimum deposit required?",
        a: "We recommend a minimum deposit of $100 for conservative trading, but $500+ is ideal for optimal position sizing and risk management. You can start with less on cent accounts. The indicator works with any account size and automatically adjusts position sizes based on your settings."
      },
      {
        q: "What is the win rate of Gold One MT4?",
        a: "Based on historical data and user reports, Gold One MT4 has shown consistent win rates between 65-75% depending on market conditions and trading style. However, past performance doesn't guarantee future results. We recommend demo trading first to understand the indicator's behavior."
      },
      {
        q: "Which timeframes does it work on?",
        a: "Gold One MT4 works effectively on M5, M15, M30, H1, H4, and D1 timeframes. H1 and H4 are recommended for most traders as they provide a good balance between signal frequency and reliability. Scalpers may prefer M5-M15, while swing traders often use H4-D1."
      },
      {
        q: "Does it work during all market sessions?",
        a: "Yes, Gold One MT4 works 24/5 during market hours. However, the best results are typically seen during the London and New York sessions when gold has the most liquidity and volatility. Asian session signals tend to have smaller movements."
      },
      {
        q: "Can I use it for other instruments besides gold?",
        a: "Gold One MT4 is specifically optimized for XAUUSD (gold). While it may generate signals on other instruments, these are not recommended as the algorithm is tuned specifically for gold's unique characteristics. We may release versions for other instruments in the future."
      }
    ]
  },
  {
    category: "Installation & Setup",
    questions: [
      {
        q: "How do I install Gold One MT4?",
        a: "Installation is simple: 1) Download the indicator files, 2) Open MT4 and go to File > Open Data Folder, 3) Navigate to MQL4/Indicators, 4) Copy the indicator files there, 5) Restart MT4. The indicator will appear in your Navigator panel. Detailed instructions are provided in our documentation."
      },
      {
        q: "Does it work with any broker?",
        a: "Gold One MT4 works with any broker that offers the MetaTrader 4 platform and XAUUSD trading. We recommend brokers with low spreads on gold, fast execution, and reliable servers. ECN brokers are preferred for the best trading conditions."
      },
      {
        q: "Can I run multiple instances of the indicator?",
        a: "Yes, you can run the indicator on multiple charts simultaneously. Each instance should have a unique Magic Number to identify its trades. You can use it on different timeframes of gold or run multiple strategies in parallel."
      },
      {
        q: "Do I need a VPS?",
        a: "A VPS (Virtual Private Server) is not required but highly recommended for uninterrupted trading. A VPS allows your MT4 to run 24/7 without needing your computer on, ensuring you never miss signals. We can recommend reliable VPS providers upon request."
      }
    ]
  },
  {
    category: "Purchasing & Support",
    questions: [
      {
        q: "What do I get when I purchase?",
        a: "You receive: 1) The compiled indicator file (.ex4), 2) Full source code (.mq4), 3) Comprehensive user manual, 4) Lifetime updates, 5) Access to our support community, 6) Priority email support, 7) Video tutorials, 8) Trading strategy guides."
      },
      {
        q: "Is there a money-back guarantee?",
        a: "Yes, we offer a 30-day money-back guarantee. If you're not satisfied with Gold One MT4 for any reason, contact our support team within 30 days of purchase for a full refund. No questions asked."
      },
      {
        q: "How do I get support?",
        a: "We provide multiple support channels: email support, live chat on our website, and a private Telegram community. Our support team typically responds within 24 hours. Premium support is available for urgent matters."
      },
      {
        q: "Are updates free?",
        a: "Yes! All future updates are completely free for lifetime. We continuously improve the algorithm based on market changes and user feedback. You'll receive email notifications when updates are available."
      },
      {
        q: "Can I use it on multiple accounts?",
        a: "The standard license allows use on up to 3 MT4 accounts. If you need more accounts, please contact us for a multi-license discount. The indicator is tied to your MT4 account number, not your computer."
      }
    ]
  },
  {
    category: "Technical Questions",
    questions: [
      {
        q: "Does it use martingale or grid strategies?",
        a: "No, Gold One MT4 does not use dangerous strategies like martingale, grid, or averaging down. Each trade has a defined stop loss and take profit. We believe in responsible risk management to protect your capital."
      },
      {
        q: "How much drawdown should I expect?",
        a: "With proper settings and risk management, drawdown typically stays below 15-20%. Using recommended settings (2% risk per trade) and following the signals consistently helps minimize drawdown. Individual results vary based on market conditions."
      },
      {
        q: "Can I customize the indicator settings?",
        a: "Yes, Gold One MT4 has extensive customization options. You can adjust risk percentage, stop loss, take profit, trailing stop, alerts, and many other parameters. Advanced users can modify the source code to create custom strategies."
      },
      {
        q: "Does the indicator repaint?",
        a: "No, Gold One MT4 signals do not repaint. Once a signal appears on a closed candle, it stays there. Entry signals are confirmed at candle close, giving you time to enter the trade without rushing."
      }
    ]
  }
];

export default function FAQ() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredFAQs = faqCategories.map(category => ({
    ...category,
    questions: category.questions.filter(
      item => 
        item.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.a.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <section id="faq" className="py-20 md:py-28 bg-gradient-to-b from-white via-navy-50/50 to-white">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge className="bg-gold-100 text-gold-700 mb-4">FAQ</Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 mb-6">
            Frequently Asked{" "}
            <span className="gold-text">Questions</span>
          </h2>
          <p className="text-lg text-navy-600 mb-8">
            Find answers to common questions about Gold One MT4
          </p>

          {/* Search Bar */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-400" />
            <input
              type="text"
              placeholder="Search questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-navy-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 bg-white text-navy-800 placeholder:text-navy-400"
            />
          </div>
        </div>

        {/* FAQ Categories */}
        <div className="space-y-8">
          {filteredFAQs.map((category, catIndex) => (
            <div key={catIndex} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gold-100">
              <div className="bg-gradient-to-r from-navy-900 to-navy-800 px-6 py-4">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-gold-400" />
                  {category.category}
                </h3>
              </div>
              <Accordion type="single" collapsible className="w-full">
                {category.questions.map((item, qIndex) => (
                  <AccordionItem key={qIndex} value={`${catIndex}-${qIndex}`} className="border-b border-navy-100 last:border-0">
                    <AccordionTrigger className="px-6 py-4 text-left hover:bg-gold-50/50 transition-colors text-navy-800 hover:text-gold-600 font-medium">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-4 text-navy-600 leading-relaxed">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-12 text-center bg-gradient-to-r from-gold-50 to-white rounded-2xl p-8 border border-gold-100">
          <h3 className="text-xl font-bold text-navy-900 mb-2">Still have questions?</h3>
          <p className="text-navy-600 mb-4">We&apos;re here to help. Contact our support team for personalized assistance.</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-gold-500 to-gold-600 text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity shadow-lg shadow-gold-500/30"
          >
            Contact Support
          </a>
        </div>
      </div>
    </section>
  );
}

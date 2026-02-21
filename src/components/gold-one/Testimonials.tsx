"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote, User, TrendingUp } from "lucide-react";

const testimonials = [
  {
    name: "Ahmed K.",
    role: "Professional Trader",
    location: "Dubai, UAE",
    rating: 5,
    text: "I've been trading gold for over 10 years, and Gold One MT4 is by far the most accurate indicator I've used. The signals are clear, and the risk management features have saved me from many bad trades. Highly recommended!",
    profit: "+$12,450",
    period: "Last 6 months"
  },
  {
    name: "Sarah M.",
    role: "Part-time Trader",
    location: "London, UK",
    rating: 5,
    text: "As a working professional, I don't have time to watch charts all day. Gold One MT4 sends me alerts, and I can quickly check and execute trades. The H4 timeframe works perfectly for my schedule. Best investment I've made!",
    profit: "+$4,820",
    period: "Last 3 months"
  },
  {
    name: "Mohammad R.",
    role: "Forex Investor",
    location: "Riyadh, Saudi Arabia",
    rating: 5,
    text: "The source code is incredibly well-written. I was able to customize it to fit my exact trading style. The support team was very helpful when I had questions about the code. Great value for money.",
    profit: "+$8,200",
    period: "Last 4 months"
  },
  {
    name: "Lisa T.",
    role: "Beginner Trader",
    location: "Singapore",
    rating: 5,
    text: "I was skeptical at first, but after trying the free version, I immediately upgraded. The documentation is excellent, and I learned so much about gold trading. Now I'm making consistent profits!",
    profit: "+$1,850",
    period: "First month"
  },
  {
    name: "David W.",
    role: "Day Trader",
    location: "New York, USA",
    rating: 5,
    text: "The accuracy on M15 timeframe is impressive. I've tried many gold indicators before, but this one actually delivers. The fact that I get the source code makes it even better - no black box trading!",
    profit: "+$6,340",
    period: "Last 2 months"
  },
  {
    name: "Fatima A.",
    role: "Swing Trader",
    location: "Abu Dhabi, UAE",
    rating: 5,
    text: "Perfect for swing trading on H4 and D1. I've been using it for 8 months now, and the signals are consistently reliable. The trailing stop feature helps me maximize profits on big moves.",
    profit: "+$15,600",
    period: "Last 8 months"
  }
];

const stats = [
  { value: "5,000+", label: "Active Traders" },
  { value: "$2.5M+", label: "Profits Generated" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "65+", label: "Countries" }
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-white via-navy-50/50 to-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="bg-gold-100 text-gold-700 mb-4">Testimonials</Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 mb-6">
            Trusted by{" "}
            <span className="gold-text">Thousands</span>{" "}
            of Traders
          </h2>
          <p className="text-lg text-navy-600">
            See what our community says about Gold One MT4
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-6 bg-white rounded-2xl shadow-lg border border-gold-100">
              <p className="text-3xl md:text-4xl font-bold gold-text">{stat.value}</p>
              <p className="text-navy-600 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="group card-hover border-0 shadow-lg bg-white overflow-hidden">
              <CardContent className="p-6">
                {/* Quote Icon */}
                <Quote className="w-10 h-10 text-gold-200 mb-4" />
                
                {/* Rating */}
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-navy-600 mb-4 leading-relaxed text-sm">
                  &quot;{testimonial.text}&quot;
                </p>

                {/* Profit Badge */}
                <div className="flex items-center gap-2 mb-4 p-3 bg-green-50 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-green-500" />
                  <span className="font-bold text-green-600">{testimonial.profit}</span>
                  <span className="text-green-500 text-sm">{testimonial.period}</span>
                </div>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-navy-100">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-navy-900">{testimonial.name}</p>
                    <p className="text-sm text-navy-500">{testimonial.role}</p>
                    <p className="text-xs text-navy-400">{testimonial.location}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Statement */}
        <div className="mt-12 text-center">
          <p className="text-navy-500 text-sm">
            All testimonials are from verified customers. Results may vary based on market conditions and trading practices.
          </p>
        </div>
      </div>
    </section>
  );
}

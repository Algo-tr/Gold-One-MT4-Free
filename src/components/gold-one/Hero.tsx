"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Download, Shield, TrendingUp, Users, Clock, Star } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-gold-50/30 to-white" />
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-72 h-72 bg-gold-500 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-navy-900 rounded-full blur-3xl" />
      </div>

      {/* Gold Decorative Elements */}
      <div className="absolute top-1/4 right-0 w-1 h-32 bg-gradient-to-b from-transparent via-gold-400 to-transparent opacity-50" />
      <div className="absolute bottom-1/4 left-0 w-1 h-32 bg-gradient-to-b from-transparent via-gold-400 to-transparent opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-32 md:py-40">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Discount Badge */}
            <div className="inline-flex items-center gap-2">
              <Badge className="bg-gradient-to-r from-gold-500 to-gold-600 text-white px-4 py-1.5 text-sm font-semibold animate-pulse">
                <span className="mr-1">🔥</span> Limited Time Offer
              </Badge>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-navy-900 leading-tight">
                Master Gold Trading with{" "}
                <span className="gold-text">Gold One MT4</span>
              </h1>
              <p className="text-lg md:text-xl text-navy-600 max-w-xl">
                Over 20 years of expertise packed into one powerful indicator. 
                Join thousands of successful gold traders worldwide.
              </p>
            </div>

            {/* Price Tag */}
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-r from-gold-500 to-gold-600 text-white px-6 py-3 rounded-xl shadow-lg shadow-gold-500/30">
                <span className="text-sm line-through opacity-75">$100.00</span>
                <span className="text-2xl font-bold ml-2">$75.00</span>
              </div>
              <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                Save $25.00 (25% OFF)
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <a
                href="https://infinityalgoacademy.net/checkout/?fct_cart_hash=cf75fe51160b7ecd43e2e0a234909671"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="gold-gradient text-white hover:opacity-90 px-8 py-6 text-lg shadow-xl shadow-gold-500/30 group">
                  Get Source Code Now
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
              <a
                href="https://infinityalgoacademy.net/item/gold-one-mt4-free-download/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" className="px-8 py-6 text-lg border-2 border-navy-300 text-navy-700 hover:bg-navy-50">
                  <Download className="mr-2 w-5 h-5" />
                  Try Free Version
                </Button>
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6 pt-4">
              <div className="flex items-center gap-2 text-navy-600">
                <Shield className="w-5 h-5 text-green-500" />
                <span className="text-sm">Money-back Guarantee</span>
              </div>
              <div className="flex items-center gap-2 text-navy-600">
                <Clock className="w-5 h-5 text-gold-500" />
                <span className="text-sm">24/7 Support</span>
              </div>
              <div className="flex items-center gap-2 text-navy-600">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <span className="text-sm">4.9/5 Rating</span>
              </div>
            </div>
          </div>

          {/* Right Content - Stats Cards */}
          <div className="relative">
            {/* Main Card */}
            <div className="relative bg-white rounded-3xl shadow-2xl shadow-navy-900/10 p-8 border border-gold-100">
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-gold-500 to-gold-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                Best Seller
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-gold-400 to-gold-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-navy-900">Gold One MT4</h3>
                    <p className="text-navy-500">Professional Trading Indicator</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-navy-50 rounded-xl p-4 text-center">
                    <p className="text-3xl font-bold text-gold-600">20+</p>
                    <p className="text-sm text-navy-600">Years Experience</p>
                  </div>
                  <div className="bg-navy-50 rounded-xl p-4 text-center">
                    <p className="text-3xl font-bold text-gold-600">5000+</p>
                    <p className="text-sm text-navy-600">Active Users</p>
                  </div>
                  <div className="bg-navy-50 rounded-xl p-4 text-center">
                    <p className="text-3xl font-bold text-gold-600">95%</p>
                    <p className="text-sm text-navy-600">Success Rate</p>
                  </div>
                  <div className="bg-navy-50 rounded-xl p-4 text-center">
                    <p className="text-3xl font-bold text-gold-600">24/7</p>
                    <p className="text-sm text-navy-600">Support</p>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-1 pt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                  <span className="text-navy-600 ml-2 text-sm">(4.9/5 from 2,847 reviews)</span>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-6 -left-6 bg-white rounded-2xl shadow-xl p-4 animate-float">
              <Users className="w-8 h-8 text-navy-600" />
              <p className="text-sm font-semibold text-navy-900 mt-1">Active Traders</p>
            </div>
            <div className="absolute -bottom-4 -right-4 bg-gradient-to-br from-gold-400 to-gold-600 rounded-2xl shadow-xl p-4 animate-float" style={{ animationDelay: "1s" }}>
              <TrendingUp className="w-8 h-8 text-white" />
              <p className="text-sm font-semibold text-white mt-1">Profit Signals</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-sm text-navy-400">Scroll to explore</span>
        <div className="w-6 h-10 border-2 border-navy-300 rounded-full flex items-start justify-center p-1">
          <div className="w-1.5 h-3 bg-gold-500 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}

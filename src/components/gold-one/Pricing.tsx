"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  CheckCircle2, 
  Shield, 
  FileCode, 
  HeadphonesIcon, 
  RefreshCw, 
  Gift,
  Zap,
  Star,
  CreditCard,
  ArrowRight
} from "lucide-react";
import { useState } from "react";

const features = [
  { text: "Full Source Code (.mq4)", included: true },
  { text: "Compiled Indicator (.ex4)", included: true },
  { text: "Lifetime Updates", included: true },
  { text: "24/7 Email Support", included: true },
  { text: "Video Tutorials", included: true },
  { text: "Trading Strategy Guide", included: true },
  { text: "30-Day Money Back Guarantee", included: true },
  { text: "3 MT4 Account License", included: true },
];

const paymentMethods = [
  { name: "Stripe", icon: CreditCard },
  { name: "PayPal", icon: CreditCard },
];

export default function Pricing() {
  const [orderBump, setOrderBump] = useState(false);

  const totalPrice = orderBump ? 97 : 75;
  const originalPrice = orderBump ? 140 : 100;

  return (
    <section id="pricing" className="py-20 md:py-28 bg-gradient-to-b from-white via-gold-50/30 to-white">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge className="bg-gold-100 text-gold-700 mb-4">Special Offer</Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 mb-6">
            Get Your{" "}
            <span className="gold-text">Gold One MT4</span>{" "}
            Source Code
          </h2>
          <p className="text-lg text-navy-600">
            Limited time offer: Get 25% OFF on the complete source code package
          </p>
        </div>

        {/* Pricing Card */}
        <div className="max-w-lg mx-auto">
          <Card className="relative overflow-hidden border-2 border-gold-400 shadow-2xl shadow-gold-500/20">
            {/* Discount Badge */}
            <div className="absolute -right-12 top-6 bg-gradient-to-r from-red-500 to-red-600 text-white px-12 py-1 rotate-45 text-sm font-semibold shadow-lg">
              25% OFF
            </div>

            <CardHeader className="bg-gradient-to-r from-navy-900 to-navy-800 text-white p-6 pb-4">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Zap className="w-6 h-6 text-gold-400" />
                <span className="text-gold-400 font-medium">Best Offer</span>
              </div>
              <h3 className="text-2xl font-bold text-center">Gold One MT4 Source Code</h3>
              <p className="text-navy-300 text-center text-sm mt-1">
                Complete package with lifetime access
              </p>
            </CardHeader>

            <CardContent className="p-6">
              {/* Price Display */}
              <div className="text-center mb-6">
                <div className="flex items-center justify-center gap-3 mb-2">
                  <span className="text-2xl text-navy-400 line-through">${originalPrice}.00</span>
                  <span className="text-4xl font-bold text-navy-900">${totalPrice}.00</span>
                </div>
                <Badge className="bg-green-100 text-green-700">
                  You save ${originalPrice - totalPrice}.00
                </Badge>
              </div>

              {/* Features List */}
              <div className="space-y-3 mb-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                    <span className="text-navy-700">{feature.text}</span>
                  </div>
                ))}
              </div>

              {/* Order Bump */}
              <div className="bg-gradient-to-r from-gold-50 to-yellow-50 rounded-xl p-4 border border-gold-200 mb-6">
                <label className="flex items-start gap-3 cursor-pointer">
                  <Checkbox
                    checked={orderBump}
                    onCheckedChange={(checked) => setOrderBump(checked as boolean)}
                    className="mt-1 data-[state=checked]:bg-gold-500 data-[state=checked]:border-gold-500"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Gift className="w-4 h-4 text-gold-600" />
                      <span className="font-semibold text-navy-900">Add Premium Support Pack</span>
                      <Badge className="bg-red-500 text-white text-xs">+$22</Badge>
                    </div>
                    <p className="text-sm text-navy-600">
                      Get priority support, private Telegram group access, and 1-on-1 setup assistance. 
                      <span className="line-through text-navy-400 ml-1">$65 value</span>
                    </p>
                  </div>
                </label>
              </div>

              {/* CTA Button */}
              <a
                href="https://infinityalgoacademy.net/checkout/?fct_cart_hash=cf75fe51160b7ecd43e2e0a234909671"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Button className="w-full gold-gradient text-white hover:opacity-90 py-6 text-lg shadow-xl shadow-gold-500/30 group">
                  <FileCode className="mr-2 w-5 h-5" />
                  Get Source Code Now
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>

              {/* Payment Methods */}
              <div className="flex items-center justify-center gap-4 mt-4">
                <span className="text-sm text-navy-500">Pay with:</span>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 bg-navy-50 px-3 py-1 rounded-md">
                    <CreditCard className="w-4 h-4 text-navy-600" />
                    <span className="text-sm font-medium text-navy-700">Stripe</span>
                  </div>
                  <div className="flex items-center gap-1 bg-navy-50 px-3 py-1 rounded-md">
                    <CreditCard className="w-4 h-4 text-navy-600" />
                    <span className="text-sm font-medium text-navy-700">PayPal</span>
                  </div>
                </div>
              </div>
            </CardContent>

            <CardFooter className="bg-navy-50 p-4 flex flex-col gap-3">
              {/* Guarantees */}
              <div className="flex items-center justify-center gap-6 text-sm text-navy-600">
                <div className="flex items-center gap-1">
                  <Shield className="w-4 h-4 text-green-500" />
                  <span>Secure Payment</span>
                </div>
                <div className="flex items-center gap-1">
                  <RefreshCw className="w-4 h-4 text-blue-500" />
                  <span>30-Day Refund</span>
                </div>
              </div>
            </CardFooter>
          </Card>
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Star, value: "4.9/5", label: "User Rating" },
            { icon: HeadphonesIcon, value: "24/7", label: "Support" },
            { icon: Shield, value: "30-Day", label: "Money Back" },
            { icon: RefreshCw, value: "Free", label: "Lifetime Updates" },
          ].map((item, index) => (
            <div key={index} className="text-center p-4 bg-white rounded-xl shadow-lg">
              <item.icon className="w-8 h-8 text-gold-500 mx-auto mb-2" />
              <p className="text-xl font-bold text-navy-900">{item.value}</p>
              <p className="text-sm text-navy-500">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Free Version Link */}
        <div className="mt-12 text-center">
          <p className="text-navy-600 mb-4">
            Want to try before you buy?
          </p>
          <a
            href="https://infinityalgoacademy.net/item/gold-one-mt4-free-download/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" className="border-gold-500 text-gold-600 hover:bg-gold-50">
              Download Free Version
            </Button>
          </a>
          <p className="text-xs text-navy-400 mt-2">
            Free version has limited features. Upgrade to get full source code.
          </p>
        </div>
      </div>
    </section>
  );
}

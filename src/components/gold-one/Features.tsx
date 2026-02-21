"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  Shield, 
  Zap, 
  Target, 
  Clock, 
  BarChart3, 
  Settings, 
  HeadphonesIcon,
  CheckCircle2,
  ArrowUpRight,
  LineChart,
  CandlestickChart
} from "lucide-react";

const mainFeatures = [
  {
    icon: TrendingUp,
    title: "Advanced Gold Algorithms",
    description: "Over 20 years of market experience distilled into powerful trading algorithms specifically designed for gold markets.",
    color: "from-gold-400 to-gold-600"
  },
  {
    icon: Target,
    title: "Precise Entry & Exit Signals",
    description: "Get accurate buy and sell signals with clearly defined entry points, stop losses, and take profit levels.",
    color: "from-navy-500 to-navy-700"
  },
  {
    icon: Shield,
    title: "Integrated Risk Management",
    description: "Built-in risk management tools help protect your capital with automatic position sizing and risk calculations.",
    color: "from-green-400 to-green-600"
  },
  {
    icon: Zap,
    title: "Real-time Alerts",
    description: "Never miss a trading opportunity with instant push notifications, email alerts, and on-screen signals.",
    color: "from-yellow-400 to-yellow-600"
  }
];

const additionalFeatures = [
  { icon: Clock, text: "Works on all timeframes" },
  { icon: BarChart3, text: "Multi-timeframe analysis" },
  { icon: Settings, text: "Customizable parameters" },
  { icon: HeadphonesIcon, text: "24/7 technical support" },
  { icon: CheckCircle2, text: "Easy installation" },
  { icon: ArrowUpRight, text: "High win rate signals" }
];

const comparisonData = [
  { feature: "Gold-Specific Algorithms", goldOne: true, others: false },
  { feature: "Source Code Included", goldOne: true, others: false },
  { feature: "20+ Years Experience", goldOne: true, others: false },
  { feature: "Free Updates", goldOne: true, others: "Limited" },
  { feature: "24/7 Support", goldOne: true, others: false },
  { feature: "Money-back Guarantee", goldOne: true, others: false },
];

export default function Features() {
  return (
    <section id="features" className="py-20 md:py-28 bg-gradient-to-b from-white via-navy-50/50 to-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="bg-gold-100 text-gold-700 mb-4">Features</Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 mb-6">
            Powerful Features for{" "}
            <span className="gold-text">Gold Trading</span>
          </h2>
          <p className="text-lg text-navy-600">
            Discover why thousands of traders trust Gold One MT4 for their gold trading journey.
            Our indicator combines cutting-edge technology with proven strategies.
          </p>
        </div>

        {/* Main Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {mainFeatures.map((feature, index) => (
            <Card key={index} className="group card-hover border-0 shadow-lg hover:shadow-2xl bg-white overflow-hidden">
              <CardContent className="p-6">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-navy-900 mb-2">{feature.title}</h3>
                <p className="text-navy-600 text-sm leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Feature List */}
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-16 border border-gold-100">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-bold text-navy-900 mb-6">Everything You Need to Succeed</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {additionalFeatures.map((item, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-navy-50/50 hover:bg-gold-50 transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-navy-700 font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="relative">
                <div className="w-48 h-48 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center shadow-2xl">
                  <CandlestickChart className="w-24 h-24 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-16 h-16 bg-navy-900 rounded-full flex items-center justify-center shadow-xl">
                  <LineChart className="w-8 h-8 text-gold-400" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gold-100">
          <div className="bg-gradient-to-r from-navy-900 to-navy-800 p-6 md:p-8">
            <h3 className="text-2xl font-bold text-white text-center">Why Choose Gold One MT4?</h3>
            <p className="text-navy-200 text-center mt-2">See how we compare to other trading indicators</p>
          </div>
          <div className="p-6 md:p-8">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-navy-100">
                    <th className="text-left py-4 px-4 text-navy-600 font-medium">Feature</th>
                    <th className="text-center py-4 px-4">
                      <span className="bg-gradient-to-r from-gold-500 to-gold-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                        Gold One MT4
                      </span>
                    </th>
                    <th className="text-center py-4 px-4 text-navy-600 font-medium">Other Indicators</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, index) => (
                    <tr key={index} className="border-b border-navy-50 hover:bg-gold-50/50 transition-colors">
                      <td className="py-4 px-4 text-navy-800">{row.feature}</td>
                      <td className="py-4 px-4 text-center">
                        {row.goldOne === true ? (
                          <CheckCircle2 className="w-6 h-6 text-green-500 mx-auto" />
                        ) : (
                          <span className="text-navy-600">{row.goldOne}</span>
                        )}
                      </td>
                      <td className="py-4 px-4 text-center">
                        {typeof row.others === "boolean" ? (
                          row.others ? (
                            <CheckCircle2 className="w-6 h-6 text-green-500 mx-auto" />
                          ) : (
                            <span className="text-red-400 text-2xl">×</span>
                          )
                        ) : (
                          <span className="text-navy-500">{row.others}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

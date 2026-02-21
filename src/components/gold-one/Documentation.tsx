"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  BookOpen, 
  Download, 
  Settings, 
  TrendingUp, 
  Shield, 
  Monitor,
  CheckCircle2,
  ArrowRight,
  FileCode,
  PlayCircle,
  AlertTriangle,
  Info
} from "lucide-react";

const installationSteps = [
  {
    step: 1,
    title: "Download MT4 Platform",
    description: "Download and install MetaTrader 4 from your broker's website or the official MetaQuotes website.",
  },
  {
    step: 2,
    title: "Download Gold One MT4",
    description: "After purchase, download the Gold One MT4 files from your account dashboard or the email confirmation.",
  },
  {
    step: 3,
    title: "Open MT4 Data Folder",
    description: "Open MT4, go to File > Open Data Folder. Navigate to the 'MQL4' folder then 'Indicators' folder.",
  },
  {
    step: 4,
    title: "Copy Indicator Files",
    description: "Copy the GoldOneMT4.ex4 file (and .mq4 if you purchased source code) into the Indicators folder.",
  },
  {
    step: 5,
    title: "Restart MT4",
    description: "Close and reopen MetaTrader 4 to refresh the indicator list.",
  },
  {
    step: 6,
    title: "Apply to Chart",
    description: "Find Gold One MT4 in the Navigator panel under Indicators. Drag and drop it onto your XAUUSD chart.",
  },
];

const parameters = [
  { name: "RiskPercent", default: "2.0", description: "Percentage of account balance to risk per trade (1-5% recommended)" },
  { name: "StopLoss", default: "50", description: "Stop loss distance in points from entry price" },
  { name: "TakeProfit", default: "100", description: "Take profit distance in points from entry price" },
  { name: "TrailingStop", default: "30", description: "Trailing stop distance in points (0 to disable)" },
  { name: "MaxSpread", default: "30", description: "Maximum allowed spread in points to filter signals" },
  { name: "TimeFrame", default: "H1", description: "Primary timeframe for analysis (M15, M30, H1, H4 recommended)" },
  { name: "AlertEnabled", default: "true", description: "Enable/disable pop-up alerts for new signals" },
  { name: "EmailAlerts", default: "false", description: "Enable/disable email notifications for signals" },
  { name: "PushNotifications", default: "true", description: "Enable/disable mobile push notifications" },
  { name: "MagicNumber", default: "123456", description: "Unique identifier for trades (change for multiple instances)" },
];

const strategies = [
  {
    title: "Trend Following Strategy",
    description: "Best for H1 and H4 timeframes. Follow the main trend direction and use the indicator signals to enter in the direction of the trend.",
    risk: "Low",
    timeframe: "H1, H4",
    minDeposit: "$500",
  },
  {
    title: "Scalping Strategy",
    description: "For M5 and M15 timeframes. Quick entries and exits based on short-term price movements. Requires more attention.",
    risk: "Medium",
    timeframe: "M5, M15",
    minDeposit: "$200",
  },
  {
    title: "Swing Trading Strategy",
    description: "For H4 and D1 timeframes. Capture larger price movements over several days. Lower stress, fewer trades.",
    risk: "Low",
    timeframe: "H4, D1",
    minDeposit: "$1000",
  },
];

const systemRequirements = [
  { icon: Monitor, label: "Platform", value: "MetaTrader 4 (MT4)" },
  { icon: FileCode, label: "OS", value: "Windows 7/8/10/11, macOS, Linux (Wine)" },
  { icon: TrendingUp, label: "Broker", value: "Any MT4 broker with XAUUSD" },
  { icon: Shield, label: "Min Deposit", value: "$100 (recommended $500+)" },
];

export default function Documentation() {
  return (
    <section id="documentation" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="bg-navy-100 text-navy-700 mb-4">Documentation</Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 mb-6">
            Complete User{" "}
            <span className="gold-text">Guide</span>
          </h2>
          <p className="text-lg text-navy-600">
            Everything you need to know about installing, configuring, and using Gold One MT4 effectively.
          </p>
        </div>

        {/* Tabs Navigation */}
        <Tabs defaultValue="installation" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 gap-2 bg-navy-50 p-2 rounded-xl mb-8">
            <TabsTrigger value="installation" className="data-[state=active]:bg-white data-[state=active]:text-gold-600">
              <Download className="w-4 h-4 mr-2" />
              Installation
            </TabsTrigger>
            <TabsTrigger value="parameters" className="data-[state=active]:bg-white data-[state=active]:text-gold-600">
              <Settings className="w-4 h-4 mr-2" />
              Parameters
            </TabsTrigger>
            <TabsTrigger value="strategies" className="data-[state=active]:bg-white data-[state=active]:text-gold-600">
              <TrendingUp className="w-4 h-4 mr-2" />
              Strategies
            </TabsTrigger>
            <TabsTrigger value="requirements" className="data-[state=active]:bg-white data-[state=active]:text-gold-600">
              <Monitor className="w-4 h-4 mr-2" />
              Requirements
            </TabsTrigger>
            <TabsTrigger value="videos" className="data-[state=active]:bg-white data-[state=active]:text-gold-600">
              <PlayCircle className="w-4 h-4 mr-2" />
              Videos
            </TabsTrigger>
          </TabsList>

          {/* Installation Tab */}
          <TabsContent value="installation" className="space-y-8">
            <div className="bg-gradient-to-r from-gold-50 to-white rounded-2xl p-8 border border-gold-100">
              <h3 className="text-2xl font-bold text-navy-900 mb-6 flex items-center gap-2">
                <Download className="w-6 h-6 text-gold-500" />
                Step-by-Step Installation Guide
              </h3>
              <div className="space-y-4">
                {installationSteps.map((step, index) => (
                  <div key={index} className="flex gap-4 items-start p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-white font-bold shrink-0">
                      {step.step}
                    </div>
                    <div>
                      <h4 className="font-semibold text-navy-900">{step.title}</h4>
                      <p className="text-navy-600 text-sm">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
              <div className="flex gap-3">
                <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0" />
                <div>
                  <h4 className="font-semibold text-amber-800 mb-2">Important Notes</h4>
                  <ul className="text-sm text-amber-700 space-y-1">
                    <li>• Make sure to enable &quot;Allow DLL imports&quot; in MT4 settings</li>
                    <li>• Disable &quot;Ask manual confirmation&quot; in MT4 options for automated trading</li>
                    <li>• Keep your MT4 terminal running for the indicator to work</li>
                    <li>• Use a VPS for 24/7 operation without interruptions</li>
                  </ul>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Parameters Tab */}
          <TabsContent value="parameters" className="space-y-8">
            <Card className="border-0 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-navy-900 to-navy-800 text-white rounded-t-xl">
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Indicator Parameters Explained
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-navy-50">
                      <tr>
                        <th className="text-left p-4 font-semibold text-navy-700">Parameter</th>
                        <th className="text-left p-4 font-semibold text-navy-700">Default</th>
                        <th className="text-left p-4 font-semibold text-navy-700">Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {parameters.map((param, index) => (
                        <tr key={index} className="border-b border-navy-50 hover:bg-gold-50/50 transition-colors">
                          <td className="p-4 font-mono text-gold-600 font-medium">{param.name}</td>
                          <td className="p-4 text-navy-600">{param.default}</td>
                          <td className="p-4 text-navy-600">{param.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <div className="flex gap-3">
                <Info className="w-6 h-6 text-blue-600 shrink-0" />
                <div>
                  <h4 className="font-semibold text-blue-800 mb-2">Pro Tips</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Start with default settings and adjust based on your trading style</li>
                    <li>• Lower RiskPercent for conservative trading, higher for aggressive</li>
                    <li>• Enable Push Notifications for mobile trading alerts</li>
                    <li>• Use different MagicNumbers when running multiple instances</li>
                  </ul>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Strategies Tab */}
          <TabsContent value="strategies" className="space-y-8">
            <div className="grid md:grid-cols-3 gap-6">
              {strategies.map((strategy, index) => (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
                  <div className={`h-2 bg-gradient-to-r ${index === 0 ? 'from-green-400 to-green-600' : index === 1 ? 'from-yellow-400 to-yellow-600' : 'from-navy-500 to-navy-700'}`} />
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-navy-900 mb-3">{strategy.title}</h3>
                    <p className="text-navy-600 text-sm mb-4">{strategy.description}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-navy-500">Risk Level:</span>
                        <span className={`font-medium ${strategy.risk === 'Low' ? 'text-green-600' : strategy.risk === 'Medium' ? 'text-yellow-600' : 'text-red-600'}`}>
                          {strategy.risk}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-navy-500">Timeframe:</span>
                        <span className="text-navy-700 font-medium">{strategy.timeframe}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-navy-500">Min Deposit:</span>
                        <span className="text-gold-600 font-medium">{strategy.minDeposit}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Requirements Tab */}
          <TabsContent value="requirements" className="space-y-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {systemRequirements.map((req, index) => (
                <Card key={index} className="text-center border-0 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <req.icon className="w-8 h-8 text-white" />
                    </div>
                    <p className="text-sm text-navy-500 mb-1">{req.label}</p>
                    <p className="font-semibold text-navy-900">{req.value}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="bg-gradient-to-r from-navy-900 to-navy-800 rounded-2xl p-8 text-white">
              <h3 className="text-xl font-bold mb-6">Recommended Setup for Best Results</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3 text-gold-400">Hardware</h4>
                  <ul className="space-y-2 text-navy-200">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-400" />
                      Intel i3 or AMD Ryzen 3 or better
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-400" />
                      4GB RAM minimum (8GB recommended)
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-400" />
                      Stable internet connection (10+ Mbps)
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3 text-gold-400">Broker Requirements</h4>
                  <ul className="space-y-2 text-navy-200">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-400" />
                      Low spread on XAUUSD (under 30 points)
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-400" />
                      Fast execution (under 100ms)
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-400" />
                      ECN or Raw spread account preferred
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Videos Tab */}
          <TabsContent value="videos" className="space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { title: "Getting Started with Gold One MT4", duration: "10:25" },
                { title: "Installation Guide (Step-by-Step)", duration: "8:15" },
                { title: "Parameter Configuration", duration: "12:30" },
                { title: "Live Trading Examples", duration: "15:45" },
              ].map((video, index) => (
                <Card key={index} className="overflow-hidden border-0 shadow-lg group cursor-pointer hover:shadow-xl transition-all">
                  <div className="relative bg-gradient-to-br from-navy-700 to-navy-900 aspect-video flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-gold-500 transition-colors">
                      <PlayCircle className="w-10 h-10 text-white" />
                    </div>
                    <span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
                      {video.duration}
                    </span>
                  </div>
                  <CardContent className="p-4">
                    <h4 className="font-semibold text-navy-900 group-hover:text-gold-600 transition-colors">{video.title}</h4>
                  </CardContent>
                </Card>
              ))}
            </div>
            <p className="text-center text-navy-500 text-sm">
              Video tutorials coming soon. Subscribe to get notified when they&apos;re available!
            </p>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

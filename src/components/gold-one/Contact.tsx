"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Mail, 
  MessageCircle, 
  MapPin, 
  Clock, 
  Send,
  Github,
  Globe,
  CheckCircle2
} from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "support@infinityalgoacademy.net",
    href: "mailto:support@infinityalgoacademy.net"
  },
  {
    icon: Globe,
    label: "Website",
    value: "infinityalgoacademy.net",
    href: "https://infinityalgoacademy.net"
  },
  {
    icon: Github,
    label: "GitHub",
    value: "Algo-tr/Gold-One-MT4-Free",
    href: "https://github.com/Algo-tr/Gold-One-MT4-Free"
  },
  {
    icon: Clock,
    label: "Support Hours",
    value: "24/7 Available",
    href: null
  }
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-gradient-to-b from-white to-navy-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="bg-navy-100 text-navy-700 mb-4">Contact Us</Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 mb-6">
            Get in{" "}
            <span className="gold-text">Touch</span>
          </h2>
          <p className="text-lg text-navy-600">
            Have questions? We&apos;re here to help. Reach out to our support team.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="border-0 shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-navy-900 to-navy-800 p-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-gold-400" />
                Send us a Message
              </h3>
            </div>
            <CardContent className="p-6">
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-green-500" />
                  </div>
                  <h4 className="text-xl font-bold text-navy-900 mb-2">Message Sent!</h4>
                  <p className="text-navy-600 mb-4">
                    Thank you for contacting us. We&apos;ll get back to you within 24 hours.
                  </p>
                  <Button 
                    onClick={() => setIsSubmitted(false)}
                    variant="outline"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1">
                        Your Name
                      </label>
                      <Input
                        type="text"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        required
                        className="border-navy-200 focus:border-gold-500 focus:ring-gold-500/20"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1">
                        Email Address
                      </label>
                      <Input
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        required
                        className="border-navy-200 focus:border-gold-500 focus:ring-gold-500/20"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1">
                      Subject
                    </label>
                    <Input
                      type="text"
                      placeholder="How can we help?"
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      required
                      className="border-navy-200 focus:border-gold-500 focus:ring-gold-500/20"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1">
                      Message
                    </label>
                    <Textarea
                      placeholder="Tell us more about your inquiry..."
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      required
                      rows={5}
                      className="border-navy-200 focus:border-gold-500 focus:ring-gold-500/20 resize-none"
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full gold-gradient text-white hover:opacity-90 py-6 shadow-lg shadow-gold-500/30"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="w-4 h-4" />
                        Send Message
                      </span>
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="space-y-6">
            {/* Info Cards */}
            {contactInfo.map((item, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-lg">
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-navy-500">{item.label}</p>
                      {item.href ? (
                        <a 
                          href={item.href} 
                          target={item.href.startsWith('http') ? '_blank' : undefined}
                          rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="text-navy-900 font-medium hover:text-gold-600 transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-navy-900 font-medium">{item.value}</p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Quick Links */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-navy-900 to-navy-800">
              <CardContent className="p-6">
                <h4 className="text-lg font-bold text-white mb-4">Quick Links</h4>
                <div className="space-y-3">
                  <a
                    href="https://infinityalgoacademy.net/item/gold-one-mt4-free-download/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-navy-200 hover:text-gold-400 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
                    Free Download Page
                  </a>
                  <a
                    href="https://infinityalgoacademy.net/checkout/?fct_cart_hash=cf75fe51160b7ecd43e2e0a234909671"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-navy-200 hover:text-gold-400 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
                    Purchase Source Code
                  </a>
                  <a
                    href="https://github.com/Algo-tr/Gold-One-MT4-Free"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-navy-200 hover:text-gold-400 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
                    GitHub Repository
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* Support Notice */}
            <div className="bg-gold-50 rounded-xl p-6 border border-gold-200">
              <h4 className="font-semibold text-navy-900 mb-2">Need Technical Support?</h4>
              <p className="text-sm text-navy-600 mb-4">
                For faster support, please include your MT4 account number and describe your issue in detail.
              </p>
              <div className="flex items-center gap-2 text-sm text-gold-700">
                <Clock className="w-4 h-4" />
                <span>Average response time: Under 24 hours</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

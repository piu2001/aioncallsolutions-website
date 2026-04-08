"use client";

import { useState, useEffect } from "react";
import { Phone, ArrowRight, CheckCircle, Clock, Shield, Sparkles } from "lucide-react";

export default function Hero() {
  const [email, setEmail] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-[#0A417A] via-[#2667FF] to-[#1AC1DD] overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#1AC1DD]/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#2667FF]/20 rounded-full blur-3xl animate-pulse-glow" />
        
        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Navigation */}
      <nav className={`relative z-10 flex items-center justify-between px-6 lg:px-12 py-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300 animate-pulse-glow">
            <Phone className="w-6 h-6 text-[#2667FF]" />
          </div>
          <span className="text-white font-bold text-xl">AI On Call</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-white/90">
          <a href="#features" className="hover:text-white transition underline-anim">Features</a>
          <a href="#pricing" className="hover:text-white transition underline-anim">Pricing</a>
          <a href="#faq" className="hover:text-white transition underline-anim">FAQ</a>
        </div>
        <a
          href="#pricing"
          className="bg-[#1AC1DD] hover:bg-[#15b5c9] text-white px-6 py-3 rounded-full font-semibold transition-all transform hover:scale-105 btn-shine shadow-lg hover:shadow-xl"
        >
          Get Started
        </a>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-20 pb-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            {/* Badge */}
            <div className={`inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <Sparkles className="w-4 h-4 text-yellow-300 animate-bounce-subtle" />
              <span className="flex h-2 w-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-white/90 text-sm">Trusted by 500+ businesses</span>
            </div>

            {/* Headline */}
            <h1 className={`font-[family-name:var(--font-playfair)] text-5xl lg:text-7xl font-bold text-white leading-tight transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              Never Miss a{" "}
              <span className="text-[#1AC1DD] neon-glow">Call</span> Again
            </h1>

            {/* Subheadline */}
            <p className={`text-xl text-white/80 leading-relaxed max-w-xl transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              AI-powered phone receptionists that answer calls 24/7, book appointments, 
              and capture leads — while you focus on growing your business.
            </p>

            {/* Trust Indicators */}
            <div className={`flex flex-wrap gap-6 text-white/70 transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              {[
                { icon: CheckCircle, text: "Setup in 48 hours" },
                { icon: CheckCircle, text: "No contracts" },
                { icon: CheckCircle, text: "Cancel anytime" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 group">
                  <item.icon className="w-5 h-5 text-[#1AC1DD] group-hover:scale-110 transition-transform" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>

            {/* CTA Form */}
            <div className={`flex flex-col sm:flex-row gap-4 max-w-md transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-6 py-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-[#1AC1DD] transition-all hover:bg-white/20"
              />
              <button className="bg-[#1AC1DD] hover:bg-[#15b5c9] text-white px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 transition-all transform hover:scale-105 whitespace-nowrap btn-shine shadow-lg hover:shadow-xl animate-pulse-glow">
                Get Free Demo
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Mini Social Proof */}
            <div className={`flex items-center gap-4 text-white/60 text-sm transition-all duration-700 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-white/20 border-2 border-[#2667FF] flex items-center justify-center text-xs font-semibold hover:scale-110 transition-transform cursor-pointer"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <span>Join 500+ businesses saving 20+ hours/week</span>
            </div>
          </div>

          {/* Hero Visual */}
          <div className={`relative hidden lg:block transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <div className="relative bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 hover-lift animate-float">
              {/* Phone Mockup */}
              <div className="bg-white rounded-2xl p-6 shadow-2xl">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#2667FF] to-[#1AC1DD] rounded-full flex items-center justify-center animate-pulse-glow">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">AI Receptionist</p>
                    <p className="text-sm text-green-500 flex items-center gap-1">
                      <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      Online
                    </p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="bg-gray-100 rounded-lg p-3 text-sm text-gray-600 animate-slide-in-left" style={{ animationDelay: '0.5s' }}>
                    "Hi, this is Mike from Downtown Dental. I missed a call earlier..."
                  </div>
                  <div className="bg-gradient-to-r from-[#2667FF] to-[#1AC1DD] text-white rounded-lg p-3 text-sm ml-8 animate-slide-in-right" style={{ animationDelay: '0.8s' }}>
                    "Hello Mike! I have 3 new patient inquiries and 2 appointments booked for tomorrow. Would you like me to send the details?"
                  </div>
                  <div className="bg-gray-100 rounded-lg p-3 text-sm text-gray-600 animate-slide-in-left" style={{ animationDelay: '1.1s' }}>
                    "Yes, please send them to my email!"
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center gap-2 hover:text-[#2667FF] transition-colors cursor-pointer">
                    <Clock className="w-4 h-4" />
                    <span>24/7 Available</span>
                  </div>
                  <div className="flex items-center gap-2 hover:text-[#2667FF] transition-colors cursor-pointer">
                    <Shield className="w-4 h-4" />
                    <span>HIPAA Compliant</span>
                  </div>
                </div>
              </div>

              {/* Floating Stats Cards */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl p-4 shadow-xl hover-lift animate-bounce-subtle">
                <p className="text-2xl font-bold gradient-text">98%</p>
                <p className="text-sm text-gray-600">Answer Rate</p>
              </div>
              <div className="absolute -top-4 -right-4 bg-gradient-to-br from-[#2667FF] to-[#1AC1DD] text-white rounded-xl p-4 shadow-xl hover-lift animate-bounce-subtle" style={{ animationDelay: '1s' }}>
                <p className="text-2xl font-bold">24/7</p>
                <p className="text-sm">Coverage</p>
              </div>
              <div className="absolute top-1/2 -right-8 bg-white rounded-xl p-3 shadow-xl hover-lift animate-float" style={{ animationDelay: '0.5s' }}>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">New Lead</p>
                    <p className="text-sm font-semibold">Just Now</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="animate-wave">
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}

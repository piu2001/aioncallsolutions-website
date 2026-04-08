"use client";

import { useState, useEffect, useRef } from "react";
import { Check, Sparkles, Zap, Crown, Rocket } from "lucide-react";

const plans = [
  {
    name: "Starter",
    setupFee: 300,
    monthly: 297,
    description: "Perfect for small businesses just getting started",
    features: [
      "AI Smart Website + Hosting",
      "Google Analytics & SEO",
      "Voice AI Chat Widget",
      "Google Review Automation",
      "Google Business Profile Optimization",
      "ChatGPT Business Listing",
      "Mobile Monitoring App",
      "Email Support",
    ],
    popular: false,
    icon: Zap,
    color: "from-gray-400 to-gray-500",
  },
  {
    name: "Professional",
    setupFee: 500,
    monthly: 497,
    description: "Best for growing businesses with higher call volume",
    features: [
      "Everything in Starter",
      "AI Phone Receptionist",
      "Full/Part-Time Coverage",
      "AI Appointment Booking",
      "Missed Call Text Back",
      "Priority Support",
      "Custom AI Training",
      "Call Transcripts",
    ],
    popular: true,
    icon: Crown,
    color: "from-[#2667FF] to-[#1AC1DD]",
  },
  {
    name: "Enterprise",
    setupFee: 700,
    monthly: 697,
    description: "For businesses ready to scale their operations",
    features: [
      "Everything in Professional",
      "Appointment Reminders",
      "Database Reactivation",
      "Social Media Ad Campaigns",
      "Dedicated Account Manager",
      "Advanced Analytics",
      "API Access",
      "White-Label Options",
    ],
    popular: false,
    icon: Rocket,
    color: "from-purple-500 to-pink-500",
  },
];

export default function Pricing() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredPlan, setHoveredPlan] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="pricing" ref={sectionRef} className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block text-[#2667FF] font-semibold text-sm uppercase tracking-wider mb-4 px-4 py-2 bg-blue-50 rounded-full">
            Pricing
          </span>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl lg:text-5xl font-bold text-gray-900 mt-4 mb-6">
            Simple, <span className="gradient-text">Transparent</span> Pricing
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            No contracts. No hidden fees. Cancel anytime. 
            Choose the plan that fits your business.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-center">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-8 transition-all duration-500 hover-lift ${
                plan.popular
                  ? "bg-gradient-to-b from-[#2667FF] to-[#1AC1DD] text-white shadow-2xl scale-105 z-10"
                  : "bg-gray-50 text-gray-900 border border-gray-200 hover:border-[#2667FF]/30"
              } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
              onMouseEnter={() => setHoveredPlan(index)}
              onMouseLeave={() => setHoveredPlan(null)}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 animate-bounce-subtle">
                  <span className="bg-white text-[#2667FF] px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1 shadow-lg">
                    <Sparkles className="w-4 h-4" />
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan Icon */}
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${
                plan.popular ? "bg-white/20" : `bg-gradient-to-br ${plan.color}`
              }`}>
                <plan.icon className={`w-8 h-8 ${plan.popular ? "text-white" : "text-white"}`} />
              </div>

              <div className="mb-6">
                <h3 className={`text-2xl font-bold mb-2 ${plan.popular ? "text-white" : "text-gray-900"}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm ${plan.popular ? "text-white/80" : "text-gray-600"}`}>
                  {plan.description}
                </p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className={`text-5xl font-bold ${plan.popular ? "text-white" : "text-gray-900"}`}>
                    ${plan.monthly}
                  </span>
                  <span className={plan.popular ? "text-white/80" : "text-gray-600"}>/month</span>
                </div>
                <p className={`text-sm mt-2 ${plan.popular ? "text-white/70" : "text-gray-500"}`}>
                  + ${plan.setupFee} setup fee
                </p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 group">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      plan.popular ? "bg-white/20" : "bg-[#2667FF]/10"
                    }`}>
                      <Check className={`w-3 h-3 ${plan.popular ? "text-white" : "text-[#2667FF]"}`} />
                    </div>
                    <span className={`text-sm ${plan.popular ? "text-white/90" : "text-gray-700"}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-4 rounded-full font-semibold transition-all transform hover:scale-105 btn-shine ${
                  plan.popular
                    ? "bg-white text-[#2667FF] hover:bg-gray-100 shadow-lg"
                    : "bg-[#2667FF] text-white hover:bg-[#1d4ed8] shadow-lg hover:shadow-xl"
                }`}
              >
                Get Started
              </button>

              <p className={`text-center text-sm mt-4 ${plan.popular ? "text-white/60" : "text-gray-500"}`}>
                No contracts • Cancel anytime
              </p>

              {/* Hover Glow Effect */}
              {hoveredPlan === index && !plan.popular && (
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#2667FF]/5 to-[#1AC1DD]/5 -z-10 blur-xl transition-opacity" />
              )}
            </div>
          ))}
        </div>

        {/* Guarantee */}
        <div className={`mt-16 text-center transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-3 bg-green-50 text-green-700 px-8 py-4 rounded-full shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <Check className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="font-semibold block">30-Day Money-Back Guarantee</span>
              <span className="text-sm text-green-600">Try risk-free for 30 days</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

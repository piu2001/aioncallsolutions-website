"use client";

import { useEffect, useRef, useState } from "react";
import { 
  Phone, 
  Calendar, 
  MessageSquare, 
  TrendingUp, 
  Clock, 
  Shield,
  Smartphone,
  Zap
} from "lucide-react";

const features = [
  {
    icon: Phone,
    title: "AI Phone Receptionist",
    description: "Human-like conversations that answer questions, take messages, and route calls intelligently.",
    color: "from-blue-500 to-cyan-400",
  },
  {
    icon: Calendar,
    title: "Smart Appointment Booking",
    description: "Seamlessly integrates with your calendar to book, reschedule, and manage appointments 24/7.",
    color: "from-purple-500 to-pink-400",
  },
  {
    icon: MessageSquare,
    title: "Lead Capture & Qualification",
    description: "Captures caller information and qualifies leads before sending them to your team.",
    color: "from-green-500 to-emerald-400",
  },
  {
    icon: TrendingUp,
    title: "Google Review Automation",
    description: "Automatically requests reviews from happy customers and responds to existing reviews.",
    color: "from-orange-500 to-yellow-400",
  },
  {
    icon: Clock,
    title: "Missed Call Text Back",
    description: "Instantly texts callers who couldn't reach you, keeping leads warm and engaged.",
    color: "from-red-500 to-rose-400",
  },
  {
    icon: Shield,
    title: "HIPAA Compliant",
    description: "Enterprise-grade security and compliance for healthcare and professional services.",
    color: "from-indigo-500 to-violet-400",
  },
  {
    icon: Smartphone,
    title: "Mobile App",
    description: "Monitor calls, view transcripts, and manage your AI from anywhere with our mobile app.",
    color: "from-teal-500 to-cyan-400",
  },
  {
    icon: Zap,
    title: "48-Hour Setup",
    description: "Get up and running quickly with our white-glove onboarding and training process.",
    color: "from-amber-500 to-orange-400",
  },
];

export default function Features() {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleCards((prev) => [...new Set([...prev, index])]);
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
    );

    const cards = document.querySelectorAll('.feature-card');
    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="features" ref={sectionRef} className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <span className="inline-block text-[#2667FF] font-semibold text-sm uppercase tracking-wider mb-4 px-4 py-2 bg-blue-50 rounded-full animate-bounce-subtle">
            Features
          </span>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl lg:text-5xl font-bold text-gray-900 mt-4 mb-6">
            Everything You Need to{" "}
            <span className="gradient-text">Never Miss a Call</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Our AI-powered platform handles every aspect of your phone communications, 
            so you can focus on what matters most — growing your business.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              data-index={index}
              className={`feature-card group bg-white rounded-2xl p-8 hover:shadow-2xl transition-all duration-500 cursor-pointer hover-lift card-border-glow ${
                visibleCards.includes(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg group-hover:shadow-xl`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#2667FF] transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors">
                {feature.description}
              </p>
              
              {/* Hover Arrow */}
              <div className="mt-4 flex items-center text-[#2667FF] font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-[-10px] group-hover:translate-x-0">
                <span className="text-sm">Learn more</span>
                <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 bg-white rounded-full px-8 py-4 shadow-lg hover:shadow-xl transition-shadow cursor-pointer group">
            <div className="w-12 h-12 bg-gradient-to-br from-[#2667FF] to-[#1AC1DD] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-gray-900">Ready to get started?</p>
              <p className="text-sm text-gray-500">Setup takes just 48 hours</p>
            </div>
            <button className="ml-4 bg-[#2667FF] text-white px-6 py-2 rounded-full font-semibold hover:bg-[#1d4ed8] transition-colors">
              Start Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

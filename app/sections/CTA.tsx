"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Phone, Sparkles } from "lucide-react";

export default function CTA() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-br from-[#0A417A] via-[#2667FF] to-[#1AC1DD] relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#1AC1DD]/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#2667FF]/20 rounded-full blur-3xl animate-pulse-glow" />
      </div>

      <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center relative z-10">
        <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
            <Sparkles className="w-4 h-4 text-yellow-300 animate-bounce-subtle" />
            <span className="text-white/90 text-sm">Limited time: Free setup on Professional plan</span>
          </div>
        </div>

        <h2 className={`font-[family-name:var(--font-playfair)] text-3xl lg:text-5xl font-bold text-white mb-6 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          Ready to Never Miss a{" "}
          <span className="text-[#1AC1DD] neon-glow">Call</span> Again?
        </h2>

        <p className={`text-xl text-white/80 mb-8 max-w-2xl mx-auto transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          Join 500+ businesses saving 20+ hours per week with AI-powered phone reception. 
          Setup takes just 48 hours.
        </p>

        <div className={`flex flex-col sm:flex-row gap-4 justify-center mb-12 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <button className="group bg-white text-[#2667FF] px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-gray-100 transition-all transform hover:scale-105 btn-shine shadow-lg hover:shadow-xl">
            Get Your Free Demo
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="group bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-white/10 transition-all transform hover:scale-105">
            <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            Call (555) 123-4567
          </button>
        </div>

        {/* Trust badges */}
        <div className={`flex flex-wrap justify-center gap-8 text-white/70 text-sm transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {[
            "30-Day Money-Back Guarantee",
            "No Contracts",
            "Setup in 48 Hours",
          ].map((badge, index) => (
            <div key={index} className="flex items-center gap-2 group">
              <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>{badge}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    business: "Mitchell's Auto Repair",
    quote: "We were missing 40% of calls during busy hours. Now our AI receptionist handles everything and we've seen a 35% increase in bookings.",
    rating: 5,
    avatar: "SM",
    color: "from-orange-400 to-red-400",
  },
  {
    name: "Dr. James Chen",
    business: "Chen Family Dental",
    quote: "Patients love that they can book appointments anytime. Our front desk team can finally focus on in-office care instead of answering phones.",
    rating: 5,
    avatar: "JC",
    color: "from-blue-400 to-cyan-400",
  },
  {
    name: "Maria Rodriguez",
    business: "Rodriguez Law Firm",
    quote: "The AI captures all the important details from potential clients. We've converted 50% more leads since implementing this.",
    rating: 5,
    avatar: "MR",
    color: "from-purple-400 to-pink-400",
  },
];

const stats = [
  { value: "500+", label: "Active Businesses", suffix: "" },
  { value: "2M+", label: "Calls Handled", suffix: "" },
  { value: "98", label: "Answer Rate", suffix: "%" },
  { value: "4.9", label: "Average Rating", suffix: "/5" },
];

const partners = ["Google", "Yelp", "Facebook", "Square", "Stripe", "HubSpot"];

export default function SocialProof() {
  const [isVisible, setIsVisible] = useState(false);
  const [counters, setCounters] = useState<number[]>([0, 0, 0, 0]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Animate counters
          stats.forEach((stat, index) => {
            const target = parseInt(stat.value.replace(/\D/g, ''));
            const duration = 2000;
            const steps = 60;
            const increment = target / steps;
            let current = 0;
            
            const timer = setInterval(() => {
              current += increment;
              if (current >= target) {
                current = target;
                clearInterval(timer);
              }
              setCounters((prev) => {
                const newCounters = [...prev];
                newCounters[index] = Math.floor(current);
                return newCounters;
              });
            }, duration / steps);
          });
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
    <section ref={sectionRef} className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Stats */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="relative inline-block">
                <p className="text-4xl lg:text-6xl font-bold gradient-text">
                  {stat.value.includes('M') ? `${counters[index]}M+` : 
                   stat.value.includes('.') ? `${(counters[index] / 10).toFixed(1)}` :
                   `${counters[index]}${stat.suffix}`}
                </p>
                <div className="absolute -inset-4 bg-gradient-to-r from-[#2667FF]/10 to-[#1AC1DD]/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <p className="text-gray-600 mt-2 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className={`flex flex-wrap justify-center items-center gap-8 mb-20 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {partners.map((partner, index) => (
            <div
              key={index}
              className="text-xl font-bold text-gray-300 hover:text-gray-600 transition-all duration-300 hover:scale-110 cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {partner}
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className={`text-center mb-12 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block text-[#2667FF] font-semibold text-sm uppercase tracking-wider mb-4 px-4 py-2 bg-blue-50 rounded-full">
            Testimonials
          </span>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Loved by Business Owners
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            See how businesses like yours are transforming their customer service
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`group bg-gray-50 rounded-2xl p-8 hover:shadow-2xl transition-all duration-500 hover-lift relative overflow-hidden ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: `${400 + index * 100}ms` }}
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote className="w-16 h-16 text-[#2667FF]" />
              </div>

              {/* Avatar & Rating */}
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-110 transition-transform`}>
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="flex gap-1 mb-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400 animate-bounce-subtle" style={{ animationDelay: `${i * 0.1}s` }} />
                    ))}
                  </div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.business}</p>
                </div>
              </div>

              <p className="text-gray-700 leading-relaxed relative z-10">
                "{testimonial.quote}"
              </p>

              {/* Hover Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState, useEffect, useRef } from "react";
import { ChevronDown, ChevronUp, MessageCircle } from "lucide-react";

const faqs = [
  {
    question: "How quickly can you set up my AI receptionist?",
    answer: "Most businesses are up and running within 48 hours. This includes AI training, phone number setup, calendar integration, and a brief onboarding call to ensure everything is configured to your preferences.",
  },
  {
    question: "Will callers know they're talking to an AI?",
    answer: "Our AI uses advanced natural language processing to sound remarkably human. While we don't try to hide that it's an AI, most callers are impressed by how natural and helpful the conversations feel. You can also customize the AI's personality to match your brand.",
  },
  {
    question: "What happens if the AI can't answer a question?",
    answer: "The AI is trained to handle common scenarios, but if it encounters something it can't handle, it will politely take a detailed message and immediately notify you via text, email, or your mobile app. You can also set up escalation rules for urgent matters.",
  },
  {
    question: "Can I keep my existing phone number?",
    answer: "Absolutely! You can port your existing business number to our system, or we can provide you with a new number. Many businesses choose to forward their existing number to our AI during specific hours (like after-hours or during busy periods).",
  },
  {
    question: "Is there a contract or commitment?",
    answer: "No contracts, ever. All our plans are month-to-month. You can cancel anytime with 30 days' notice. We believe in earning your business every month through exceptional service.",
  },
  {
    question: "What industries do you work with?",
    answer: "We work with a wide range of service-based businesses including dental practices, law firms, auto repair shops, HVAC companies, real estate agencies, salons, and more. Our AI is customized for each industry's specific terminology and common scenarios.",
  },
  {
    question: "How does appointment booking work?",
    answer: "Our AI integrates with popular calendar systems (Google Calendar, Outlook, Calendly, etc.) and can check your real-time availability. It books appointments directly into your calendar, sends confirmation texts to callers, and can even handle rescheduling requests.",
  },
  {
    question: "Is my data secure and private?",
    answer: "Yes. We use enterprise-grade encryption and are fully HIPAA compliant for healthcare providers. All call data is stored securely, and we never share or sell your information. You own all your data and can export it anytime.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="faq" ref={sectionRef} className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block text-[#2667FF] font-semibold text-sm uppercase tracking-wider mb-4 px-4 py-2 bg-blue-50 rounded-full">
            FAQ
          </span>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl lg:text-5xl font-bold text-gray-900 mt-4 mb-6">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Everything you need to know about our AI receptionist service
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`bg-white rounded-xl border border-gray-200 overflow-hidden transition-all duration-500 hover:shadow-lg ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors group"
              >
                <span className="font-semibold text-gray-900 pr-8 group-hover:text-[#2667FF] transition-colors">
                  {faq.question}
                </span>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                  openIndex === index ? "bg-[#2667FF] text-white rotate-180" : "bg-gray-100 text-gray-400 group-hover:bg-[#2667FF]/10 group-hover:text-[#2667FF]"
                }`}>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </div>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-96' : 'max-h-0'}`}>
                <div className="px-6 pb-6">
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Still have questions */}
        <div className={`mt-12 text-center transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white rounded-2xl px-8 py-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-gradient-to-br from-[#2667FF] to-[#1AC1DD] rounded-full flex items-center justify-center">
              <MessageCircle className="w-7 h-7 text-white" />
            </div>
            <div className="text-center sm:text-left">
              <p className="text-gray-600 mb-1">Still have questions?</p>
              <a href="#" className="text-[#2667FF] font-semibold hover:underline text-lg">
                Contact our team — we're here to help!
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

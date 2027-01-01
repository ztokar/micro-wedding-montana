'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What is considered a micro wedding?',
    answer: 'A micro wedding is a smaller celebration built around meaningful time with a close group of guests. Each venue sets its own guest limit.',
  },
  {
    question: 'How many guests can attend a micro wedding at your venue?',
    answer: 'Ask North Star Ranch about the current wedding setup and guest limit for your dates before sending invitations.',
  },
  {
    question: 'Can North Star Ranch work as a destination wedding base?',
    answer: 'The ranch has onsite lodging and sits eight miles from downtown Whitefish, twenty-five minutes from Glacier Park International Airport, and less than forty-five minutes from Glacier National Park.',
  },
  {
    question: 'How far is the venue from Glacier National Park?',
    answer: 'We are less than 45 minutes from Glacier National Park and 25 minutes from Glacier Park International Airport.',
  },
  {
    question: 'Does the Montana micro wedding venue have onsite lodging?',
    answer: 'North Star Ranch has onsite lodging across a five-bedroom chalet, four cabins, and an eight-room lodge. Ask which accommodations are available for your dates.',
  },
  {
    question: 'How many guests can sleep at the ranch?',
    answer: 'Up to 30 guests sleep on the property, across the five-bedroom chalet, four cabins and eight-room lodge.',
  },
  {
    question: 'What happens if it rains on the wedding day?',
    answer: 'Dinner and dancing move into the Great Room, our indoor space. Ask us how the Great Room sets up for your guest count.',
  },
  {
    question: 'Do you plan or cater the wedding?',
    answer: 'You choose and hire your own planner, caterer and other vendors. We rent you the ranch and its lodging, and we can point you to local caterers.',
  },
  {
    question: 'How is a wedding at North Star Ranch priced?',
    answer: 'We quote for your dates and the nights you need. The whole ranch can be rented for a wedding weekend.',
  },
];

export default function FAQ() {
  const [isVisible, setIsVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('faq');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="faq" className="py-24 md:py-32 bg-cream grain">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-sage-600 font-body mb-4">
            Common Questions
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light mb-6 leading-tight">
            Montana Micro Wedding
            <span className="block italic font-normal mt-2 text-sage-700">FAQs</span>
          </h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white border-2 border-earth-200"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-sage-50 transition-colors"
              >
                <span className="text-lg md:text-xl font-light pr-8">{faq.question}</span>
                <ChevronDown
                  className={`w-6 h-6 text-sage-600 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="px-6 pb-5"
                >
                  <p className="text-earth-700 leading-relaxed text-lg">{faq.answer}</p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-earth-700 mb-6 text-lg">Have more questions?</p>
          <a
            href="#contact"
            className="inline-block px-10 py-4 bg-sage-700 text-white font-medium tracking-wide hover:bg-sage-800 transition-all duration-300 hover:scale-105"
          >
            Request Wedding Information
          </a>
        </motion.div>
      </div>
    </section>
  );
}

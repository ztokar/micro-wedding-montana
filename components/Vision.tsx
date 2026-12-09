'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Vision() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('vision');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="vision" className="overflow-hidden py-24 md:py-32 bg-cream grain">
      <div className="max-w-7xl mx-auto px-6">
        {/* First Block - Image Left */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative h-[500px] md:h-[600px] overflow-hidden"
          >
            <img
              src="/images/montana-scenic-wedding.jpg"
              alt="Montana wedding setup at North Star Ranch"
              className="w-full h-full object-cover shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-sage-900/20 to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-sm tracking-[0.3em] uppercase text-sage-600 font-body">The Setting</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight">
              An Intimate Wedding in Montana
              <span className="block italic font-normal mt-2 text-sage-700">With Room to Stay Together</span>
            </h2>
            <div className="space-y-4 text-earth-800 leading-relaxed text-lg">
              <p>
                North Star Ranch sits on 40 private acres near Whitefish, among meadows and woods bordered by Flathead National Forest. An intimate wedding here does not depend on a hotel ballroom or a public park.
              </p>
              <p>
                In our view, onsite lodging is what makes a wedding intimate. Guests settle in, share meals and talk for days, instead of meeting for one evening and driving back to town.
              </p>
              <p className="font-medium text-sage-700">A private gathering place near Whitefish, the airport, and Glacier.</p>
            </div>
          </motion.div>
        </div>

        {/* Second Block - Image Right */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6 md:order-1"
          >
            <p className="text-sm tracking-[0.3em] uppercase text-sage-600 font-body">The Guest Experience</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight">
              Plan a Destination Micro Wedding
              <span className="block italic font-normal mt-2 text-sage-700">Around One Home Base</span>
            </h2>
            <div className="space-y-4 text-earth-800 leading-relaxed text-lg">
              <p>
                Start a destination micro wedding with three questions: who comes, where they sleep, and how many days you want together. We would answer the second one first.
              </p>
              <p>
                With the ceremony, the dinner and the beds on one property, Glacier National Park and downtown Whitefish become day trips for the group, not a schedule of shuttles.
              </p>
              <p className="italic text-sage-700">Keep the guest list close and give the wedding weekend room to breathe.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="relative h-[500px] md:h-[600px] overflow-hidden md:order-2"
          >
            <img
              src="/images/ranch-wedding.jpg"
              alt="Outdoor wedding gathering at North Star Ranch"
              className="w-full h-full object-cover shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-tl from-earth-900/20 to-transparent" />
          </motion.div>
        </div>

        {/* Third Block - Full Width Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center max-w-4xl mx-auto py-16"
        >
          <blockquote className="text-3xl md:text-4xl lg:text-5xl font-light italic leading-relaxed text-sage-800">
            The best part of a smaller wedding is not doing less.
            <span className="block mt-4 font-normal text-earth-700">It is having more time with your people.</span>
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}

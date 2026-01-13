"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import {
  Users,
  Handshake,
  Leaf,
  Coins,
  MessageCircle,
  ArrowUpCircle,
  Factory,
  CircleHelp,
  Sprout,
  Edit,
  CircleArrowLeft,
  TriangleAlert,
  MessageCircleQuestion,
  Droplets,
  Cone,
  User,
  Recycle,
  Heart,
  TrendingUp,
  ShieldCheck
} from "lucide-react";

const FloatingShape = () => {
  return (
    <motion.div
      className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary rounded-full mix-blend-multiply filter blur-2xl opacity-50"
      animate={{
        x: ["0%", "100%", "0%"],
        y: ["0%", "50%", "0%"],
        rotate: [0, 360, 0],
        scale: [1, 1.2, 1],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        repeatType: "loop",
        ease: "easeInOut",
      }}
    />
  );
};


const FarmerSupport = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  return (
    <section ref={ref} className="py-24 md:py-32 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-3xl font-bold text-white text-center mb-8"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Supporting Our Local Farmers
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div
            className="p-6 bg-black rounded-2xl shadow-2xl shadow-black/10"
            variants={variants}
          >
            <Handshake className="text-primary w-12 h-12 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Fair Prices</h3>
            <p className="text-gray-400">
              We ensure fair prices for our farmers, providing them with a stable income and encouraging sustainable farming practices.
            </p>
          </motion.div>
          <motion.div
            className="p-6 bg-black rounded-2xl shadow-2xl shadow-black/10"
            variants={variants}
          >
            <Factory className="text-primary w-12 h-12 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Direct Sourcing</h3>
            <p className="text-gray-400">
              By sourcing directly from local farms, we cut out the middleman and support the local economy.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const CommunityInitiatives = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  return (
    <section ref={ref} className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-3xl font-bold text-white text-center mb-8"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Community Initiatives
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div
            className="p-6 bg-black rounded-2xl shadow-2xl shadow-black/10"
            variants={variants}
          >
            <Heart className="text-primary w-12 h-12 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Nutrition Programs</h3>
            <p className="text-gray-400">
              We support local nutrition programs to ensure that children and families have access to healthy dairy products.
            </p>
          </motion.div>
          <motion.div
            className="p-6 bg-black rounded-2xl shadow-2xl shadow-black/10"
            variants={variants}
          >
            <TrendingUp className="text-primary w-12 h-12 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Health Awareness</h3>
            <p className="text-gray-400">
              We conduct health awareness campaigns to educate the community about the benefits of fresh milk.
            </p>
          </motion.div>
          <motion.div
            className="p-6 bg-black rounded-2xl shadow-2xl shadow-black/10"
            variants={variants}
          >
            <Users className="text-primary w-12 h-12 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Community Events</h3>
            <p className="text-gray-400">
              We actively participate in local community events to promote health and well-being.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const Sustainability = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  return (
    <section ref={ref} className="py-24 md:py-32 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-3xl font-bold text-white text-center mb-8"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Sustainability Initiatives
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div
            className="p-6 bg-black rounded-2xl shadow-2xl shadow-black/10"
            variants={variants}
          >
            <Leaf className="text-primary w-12 h-12 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Eco-Friendly Practices</h3>
            <p className="text-gray-400">
              We adopt eco-friendly practices in our farming and production processes to minimize our environmental impact.
            </p>
          </motion.div>
          <motion.div
            className="p-6 bg-black rounded-2xl shadow-2xl shadow-black/10"
            variants={variants}
          >
            <Recycle className="text-primary w-12 h-12 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Waste Reduction</h3>
            <p className="text-gray-400">
              We are committed to reducing waste and promoting recycling initiatives within our community.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const EconomicContribution = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  return (
    <section ref={ref} className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-3xl font-bold text-white text-center mb-8"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Economic Contribution
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div
            className="p-6 bg-black rounded-2xl shadow-2xl shadow-black/10"
            variants={variants}
          >
            <Coins className="text-primary w-12 h-12 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Local Economy Boost</h3>
            <p className="text-gray-400">
              Our operations contribute significantly to the local economy by creating jobs and supporting local businesses.
            </p>
          </motion.div>
          <motion.div
            className="p-6 bg-black rounded-2xl shadow-2xl shadow-black/10"
            variants={variants}
          >
            <ShieldCheck className="text-primary w-12 h-12 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Sustainable Growth</h3>
            <p className="text-gray-400">
              We are committed to sustainable growth that benefits both our business and the local community.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  const testimonialsData = [
    {
      id: 1,
      name: "Priya Sharma",
      text: "Milk Fresh has made a significant difference in our community. Their support for local farmers and nutrition programs is commendable.",
    },
    {
      id: 2,
      name: "Ravi Kumar",
      text: "I appreciate Milk Fresh's commitment to sustainability. Their eco-friendly practices are a step in the right direction.",
    },
    {
      id: 3,
      name: "Anita Patel",
      text: "Knowing that Milk Fresh supports local farmers gives me peace of mind. It's great to see a company that cares about its community.",
    },
  ];

  return (
    <section ref={ref} className="py-24 md:py-32 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-3xl font-bold text-white text-center mb-8"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Testimonials
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 gap-8"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {testimonialsData.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              className="p-6 bg-black rounded-2xl shadow-2xl shadow-black/10"
              variants={variants}
            >
              <User className="text-primary w-12 h-12 mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">{testimonial.name}</h3>
              <p className="text-gray-400">{testimonial.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default function Page() {
  return (
    <div className="bg-black text-white font-inter min-h-screen overflow-hidden">
       <FloatingShape />
      <FarmerSupport />
      <CommunityInitiatives />
      <Sustainability />
      <EconomicContribution />
      <Testimonials />
    </div>
  );
}
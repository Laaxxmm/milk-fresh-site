"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  HeartHandshake,
  BowlRice,
  Bone,
  Lightbulb,
  CircleHelp,
  Sprout,
  Edit,
  CircleArrowLeft,
  TriangleAlert,
  MessageCircleQuestion,
  Factory,
  Droplets,
  Cone,
  Milk,
  Leaf,
  User2,
  LayoutGrid,
  Cloud,
  Sun,
  Waves,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  CheckCircle,
  Flame,
  Scale,
  Brain,
  Shield,
  Utensils,
  Accessibility,
  Droplet,
  MessageSquareQuote,
  ChevronsDown,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

// =============================================================================
// FLOATING SHAPE COMPONENT
// =============================================================================
const FloatingShape = () => {
  return (
    <motion.div
      className="absolute top-0 left-0 w-full h-full"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 0.2, scale: 1 }}
      transition={{ duration: 2, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.circle
          cx="100"
          cy="100"
          r="40"
          fill="#00FFCC"
          animate={{
            x: [0, 20, -20, 0],
            y: [0, -10, 10, 0],
            rotate: [0, 360],
          }}
          transition={{ duration: 8, ease: "linear", repeat: Infinity }}
        />
        <motion.rect
          x="30"
          y="30"
          width="30"
          height="30"
          fill="#facc15"
          animate={{
            x: [0, -15, 15, 0],
            y: [0, 10, -10, 0],
            rotate: [360, 0],
          }}
          transition={{ duration: 10, ease: "linear", repeat: Infinity }}
        />
      </svg>
    </motion.div>
  );
};

// =============================================================================
// IMMUNITY SECTION COMPONENT
// =============================================================================
const ImmunitySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  return (
    <section ref={ref} className="py-24 md:py-32 bg-black text-white relative overflow-hidden">
      <FloatingShape />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <motion.h2
          className="text-[clamp(2rem,5vw,3.5rem)] font-lexend font-bold mb-8 text-center"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Boost Your Immunity with Milk Fresh
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ staggerChildren: 0.15 }}
        >
          <motion.div className="p-6 rounded-2xl shadow-2xl shadow-black/10 bg-muted/10 backdrop-blur-sm">
            <div className="flex items-center space-x-4 mb-4">
              <ShieldCheck className="w-8 h-8 text-primary" />
              <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold">Strengthens Immune System</h3>
            </div>
            <p className="text-[clamp(1rem,2vw,1.25rem)] font-inter">
              Milk Fresh products are rich in essential vitamins and minerals that support a healthy immune system, helping you stay protected against illnesses.
            </p>
          </motion.div>
          <motion.div className="p-6 rounded-2xl shadow-2xl shadow-black/10 bg-muted/10 backdrop-blur-sm">
            <div className="flex items-center space-x-4 mb-4">
              <HeartHandshake className="w-8 h-8 text-primary" />
              <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold">Supports Overall Well-being</h3>
            </div>
            <p className="text-[clamp(1rem,2vw,1.25rem)] font-inter">
              Regular consumption of Milk Fresh milk and dairy products contributes to your overall health and well-being, ensuring you feel your best every day.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// =============================================================================
// NUTRITION SECTION COMPONENT
// =============================================================================
const NutritionSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  return (
    <section ref={ref} className="py-24 md:py-32 bg-muted text-white relative overflow-hidden">
      <FloatingShape />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <motion.h2
          className="text-[clamp(2rem,5vw,3.5rem)] font-lexend font-bold mb-8 text-center"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Nutritional Benefits of Milk Fresh
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ staggerChildren: 0.15 }}
        >
          <motion.div className="p-6 rounded-2xl shadow-2xl shadow-black/10 bg-black/10 backdrop-blur-sm">
            <div className="flex items-center space-x-4 mb-4">
              <Flame className="w-8 h-8 text-primary" />
              <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold">Rich in Essential Nutrients</h3>
            </div>
            <p className="text-[clamp(1rem,2vw,1.25rem)] font-inter">
              Milk Fresh is packed with essential nutrients like calcium, protein, and vitamins, which are crucial for maintaining a healthy body.
            </p>
          </motion.div>
          <motion.div className="p-6 rounded-2xl shadow-2xl shadow-black/10 bg-black/10 backdrop-blur-sm">
            <div className="flex items-center space-x-4 mb-4">
              <Scale className="w-8 h-8 text-primary" />
              <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold">Supports Healthy Growth</h3>
            </div>
            <p className="text-[clamp(1rem,2vw,1.25rem)] font-inter">
              Our dairy products provide the necessary building blocks for growth and development, making them an ideal choice for children and adolescents.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// =============================================================================
// DIGESTION SECTION COMPONENT
// =============================================================================
const DigestionSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  return (
    <section ref={ref} className="py-24 md:py-32 bg-black text-white relative overflow-hidden">
      <FloatingShape />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <motion.h2
          className="text-[clamp(2rem,5vw,3.5rem)] font-lexend font-bold mb-8 text-center"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Easy on Your Digestive System
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ staggerChildren: 0.15 }}
        >
          <motion.div className="p-6 rounded-2xl shadow-2xl shadow-black/10 bg-muted/10 backdrop-blur-sm">
            <div className="flex items-center space-x-4 mb-4">
              <BowlRice className="w-8 h-8 text-primary" />
              <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold">Promotes Healthy Digestion</h3>
            </div>
            <p className="text-[clamp(1rem,2vw,1.25rem)] font-inter">
              Milk Fresh products are easy to digest, ensuring your body absorbs all the essential nutrients without causing discomfort.
            </p>
          </motion.div>
          <motion.div className="p-6 rounded-2xl shadow-2xl shadow-black/10 bg-muted/10 backdrop-blur-sm">
            <div className="flex items-center space-x-4 mb-4">
              <Brain className="w-8 h-8 text-primary" />
              <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold">Supports Gut Health</h3>
            </div>
            <p className="text-[clamp(1rem,2vw,1.25rem)] font-inter">
              Our milk contains probiotics that support a healthy gut, improving digestion and overall well-being.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// =============================================================================
// BONE HEALTH SECTION COMPONENT
// =============================================================================
const BoneHealthSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  return (
    <section ref={ref} className="py-24 md:py-32 bg-muted text-white relative overflow-hidden">
      <FloatingShape />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <motion.h2
          className="text-[clamp(2rem,5vw,3.5rem)] font-lexend font-bold mb-8 text-center"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Strengthen Your Bones with Milk Fresh
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ staggerChildren: 0.15 }}
        >
          <motion.div className="p-6 rounded-2xl shadow-2xl shadow-black/10 bg-black/10 backdrop-blur-sm">
            <div className="flex items-center space-x-4 mb-4">
              <Bone className="w-8 h-8 text-primary" />
              <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold">Rich in Calcium</h3>
            </div>
            <p className="text-[clamp(1rem,2vw,1.25rem)] font-inter">
              Milk Fresh is an excellent source of calcium, essential for maintaining strong and healthy bones.
            </p>
          </motion.div>
          <motion.div className="p-6 rounded-2xl shadow-2xl shadow-black/10 bg-black/10 backdrop-blur-sm">
            <div className="flex items-center space-x-4 mb-4">
              <Shield className="w-8 h-8 text-primary" />
              <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold">Prevents Bone-Related Issues</h3>
            </div>
            <p className="text-[clamp(1rem,2vw,1.25rem)] font-inter">
              Regular consumption of our milk helps prevent bone-related issues such as osteoporosis, ensuring long-term bone health.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// =============================================================================
// EXPERT ADVICE SECTION COMPONENT
// =============================================================================
const ExpertAdviceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  return (
    <section ref={ref} className="py-24 md:py-32 bg-black text-white relative overflow-hidden">
      <FloatingShape />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <motion.h2
          className="text-[clamp(2rem,5vw,3.5rem)] font-lexend font-bold mb-8 text-center"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Expert Advice on Dairy Consumption
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ staggerChildren: 0.15 }}
        >
          <motion.div className="p-6 rounded-2xl shadow-2xl shadow-black/10 bg-muted/10 backdrop-blur-sm">
            <div className="flex items-center space-x-4 mb-4">
              <Lightbulb className="w-8 h-8 text-primary" />
              <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold">Balanced Diet</h3>
            </div>
            <p className="text-[clamp(1rem,2vw,1.25rem)] font-inter">
              Experts recommend including dairy products as part of a balanced diet to ensure you receive all the essential nutrients your body needs.
            </p>
          </motion.div>
          <motion.div className="p-6 rounded-2xl shadow-2xl shadow-black/10 bg-muted/10 backdrop-blur-sm">
            <div className="flex items-center space-x-4 mb-4">
              <Utensils className="w-8 h-8 text-primary" />
              <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold">Choose Fresh Products</h3>
            </div>
            <p className="text-[clamp(1rem,2vw,1.25rem)] font-inter">
              Opt for fresh, high-quality dairy products like Milk Fresh to maximize the health benefits and ensure you are consuming the best for your well-being.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// =============================================================================
// MAIN PAGE COMPONENT
// =============================================================================
const Page = () => {
  return (
    <div className="bg-black text-white">
      <ImmunitySection />
      <NutritionSection />
      <DigestionSection />
      <BoneHealthSection />
      <ExpertAdviceSection />
    </div>
  );
};

export default Page;
"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import {
  Factory,
  CircleHelp,
  Sprout,
  Edit,
  CircleArrowLeft,
  TriangleAlert,
  MessageCircleQuestion,
  Droplets,
  Cone,
  Cow,
  ShieldCheck,
  Users,
  Leaf,
  HeartHandshake,
  Wheat,
  Truck,
} from "lucide-react";

// ==========================================================================
// SUB-COMPONENTS
// ==========================================================================

const OurStory = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.section
      ref={ref}
      className="bg-muted text-white rounded-2xl shadow-2xl shadow-black/10 overflow-hidden"
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: 0.8, delay: 0.2 }}
      style={{
        transformOrigin: "top center",
      }}
    >
      <div className="container py-24 md:py-32">
        <h2 className="text-primary text-[clamp(2rem,5vw,3.5rem)] font-lexend font-bold mb-8 text-center">Our Story</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <Image
              src="/images/farm-story.jpg"
              alt="Milk Fresh Farm"
              width={500}
              height={300}
              className="rounded-2xl object-cover w-full h-full"
            />
          </div>
          <div>
            <p className="text-[clamp(1rem,2vw,1.25rem)] font-inter leading-relaxed">
              Milk Fresh was born from a simple desire: to provide families in Bangalore with 100% shudd milk, straight from the farm to your doorstep. We started small, with a handful of cows and a commitment to quality. Today, we're proud to be a trusted source of fresh dairy, upholding the same values we began with.
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

const OurValues = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const values = [
    { icon: Cow, title: "Purity", description: "We ensure our milk is 100% shudd, with no additives or preservatives." },
    { icon: ShieldCheck, title: "Quality", description: "We adhere to the highest standards of quality, from farm to table." },
    { icon: HeartHandshake, title: "Integrity", description: "We're committed to transparency and ethical practices in all that we do." },
    { icon: Users, title: "Community", description: "We support local farmers and contribute to the well-being of our community." },
  ];

  return (
    <motion.section
      ref={ref}
      className="bg-muted text-white rounded-2xl shadow-2xl shadow-black/10 overflow-hidden"
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: 0.8, delay: 0.2 }}
      style={{
        transformOrigin: "top center",
      }}
    >
      <div className="container py-24 md:py-32">
        <h2 className="text-secondary text-[clamp(2rem,5vw,3.5rem)] font-lexend font-bold mb-8 text-center">Our Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              className="p-6 rounded-xl border border-border hover:border-primary transition-colors duration-300"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
            >
              <value.icon className="text-primary w-8 h-8 mb-4" />
              <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold mb-2">{value.title}</h3>
              <p className="text-[clamp(0.875rem,1.5vw,1rem)] font-inter">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

const OurFarm = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.section
      ref={ref}
      className="bg-muted text-white rounded-2xl shadow-2xl shadow-black/10 overflow-hidden"
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: 0.8, delay: 0.2 }}
      style={{
        transformOrigin: "top center",
      }}
    >
      <div className="container py-24 md:py-32">
        <h2 className="text-accent text-[clamp(2rem,5vw,3.5rem)] font-lexend font-bold mb-8 text-center">Our Farm</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-[clamp(1rem,2vw,1.25rem)] font-inter leading-relaxed">
              Our cows graze on lush, green pastures, ensuring they produce the freshest, most nutritious milk. We believe in sustainable farming practices that protect the environment and promote animal welfare. Visit our farm and see the difference for yourself!
            </p>
          </div>
          <div>
            <Image
              src="/images/cows-grazing.jpg"
              alt="Cows Grazing"
              width={500}
              height={300}
              className="rounded-2xl object-cover w-full h-full"
            />
          </div>
        </div>
      </div>
    </motion.section>
  );
};

const QualityAssurance = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.section
      ref={ref}
      className="bg-muted text-white rounded-2xl shadow-2xl shadow-black/10 overflow-hidden"
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: 0.8, delay: 0.2 }}
      style={{
        transformOrigin: "top center",
      }}
    >
      <div className="container py-24 md:py-32">
        <h2 className="text-primary text-[clamp(2rem,5vw,3.5rem)] font-lexend font-bold mb-8 text-center">Quality Assurance</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <Image
              src="/images/milk-testing.jpg"
              alt="Milk Testing"
              width={500}
              height={300}
              className="rounded-2xl object-cover w-full h-full"
            />
          </div>
          <div>
            <p className="text-[clamp(1rem,2vw,1.25rem)] font-inter leading-relaxed">
              We take quality seriously. Our milk undergoes rigorous testing at every stage, from the farm to your doorstep. We ensure it meets the highest standards of purity and safety. Our commitment to quality is unwavering.
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

const Team = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const teamMembers = [
    { name: "John Doe", role: "Farm Manager", image: "/images/team-member-1.jpg" },
    { name: "Jane Smith", role: "Quality Control", image: "/images/team-member-2.jpg" },
    { name: "Peter Jones", role: "Delivery Driver", image: "/images/team-member-3.jpg" },
  ];

  return (
    <motion.section
      ref={ref}
      className="bg-muted text-white rounded-2xl shadow-2xl shadow-black/10 overflow-hidden"
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: 0.8, delay: 0.2 }}
      style={{
        transformOrigin: "top center",
      }}
    >
      <div className="container py-24 md:py-32">
        <h2 className="text-secondary text-[clamp(2rem,5vw,3.5rem)] font-lexend font-bold mb-8 text-center">Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              className="text-center"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
            >
              <Image
                src={member.image}
                alt={member.name}
                width={300}
                height={300}
                className="rounded-full object-cover w-full h-full mb-4"
              />
              <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold">{member.name}</h3>
              <p className="text-[clamp(0.875rem,1.5vw,1rem)] font-inter">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

// ==========================================================================
// MAIN PAGE COMPONENT
// ==========================================================================

const Page = () => {
  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(61,90,254,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(61,90,254,0.03)_1px,transparent_1px)] bg-[length:60px_60px] z-0" />

      <main className="relative z-20">
        <section className="py-24 md:py-32">
          <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-primary text-[clamp(3rem,8vw,6rem)] font-lexend font-extrabold text-center mb-12">About Milk Fresh</h1>
            <p className="text-[clamp(1rem,2vw,1.25rem)] font-inter leading-relaxed text-center">
              Learn about our journey, our values, and our commitment to delivering 100% shudd milk to your family.
            </p>
          </div>
        </section>

        <OurStory />
        <OurValues />
        <OurFarm />
        <QualityAssurance />
        <Team />

        <section className="py-24 md:py-32">
          <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-[clamp(1rem,2vw,1.25rem)] font-inter">
              © {new Date().getFullYear()} Milk Fresh. All rights reserved.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Page;
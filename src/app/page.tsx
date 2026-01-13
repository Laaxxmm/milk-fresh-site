"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import {
  ArrowDown,
  Truck,
  Leaf,
  Smile,
  MessageCircle,
  PhoneCall,
  Mail,
  Home,
  CircleHelp,
  Sprout,
  Edit,
  CircleArrowLeft,
  TriangleAlert,
  MessageCircleQuestion,
  Factory
} from "lucide-react";
import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Environment } from "@react-three/drei";

// ========================= FLOATING SHAPE COMPONENT =========================
const FloatingShape = () => {
  return (
    <Float speed={4} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh castShadow>
        <boxGeometry args={[1.5, 1.5, 1.5]} />
        <MeshDistortMaterial
          distort={0.4}
          speed={2}
          roughness={0.2}
          color="#00FFCC"
        />
      </mesh>
    </Float>
  );
};

// ========================= HERO SECTION COMPONENT =========================
const HeroSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const text = "Freshness Delivered Daily.";
  const words = text.split(" ");

  const wordVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeInOut",
      },
    },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.5,
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <section className="relative h-[calc(100vh-80px)] bg-black text-white overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(61,90,254,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(61,90,254,0.03)_1px,transparent_1px)] bg-[length:60px_60px] z-0" />
      <div className="absolute inset-0 overflow-hidden">
        <Canvas className="w-full h-full">
          <ambientLight intensity={0.3} />
          <directionalLight position={[5, 5, 5]} castShadow />
          <Suspense fallback={null}>
            <FloatingShape />
            <Environment preset="city" background blur={0.5} />
          </Suspense>
        </Canvas>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col justify-center items-center h-full text-center">
        <motion.h1
          className="text-[clamp(3rem, 8vw, 6rem)] font-lexend font-bold mb-4 shadow-2xl shadow-black/20"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {words.map((word, index) => (
            <motion.span
              key={index}
              variants={wordVariants}
              style={{ display: "inline-block" }}
            >
              {word}{" "}
            </motion.span>
          ))}
        </motion.h1>
        <motion.p
          className="text-[clamp(1rem, 2vw, 1.25rem)] font-inter mb-8 max-w-xl shadow-2xl shadow-black/20"
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 1 } } }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Delivering 100% Shudd Milk to Bangalore Families.
        </motion.p>
        <motion.div
          className="flex space-x-4"
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 1.2 } } }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <Link href="/products" className="bg-primary text-black py-3 px-6 rounded-full font-bold hover:scale-105 transition-transform duration-300 shadow-md">
            Our Products
          </Link>
          <Link href="/about" className="bg-transparent border border-white py-3 px-6 rounded-full font-bold hover:bg-white hover:text-black transition-colors duration-300 shadow-md">
            Learn More
          </Link>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <motion.a
          href="#about"
          className="text-white hover:text-primary transition-colors duration-300"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-6 h-6" />
        </motion.a>
      </div>
    </section>
  );
};

// ========================= ABOUT SECTION COMPONENT =========================
const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeInOut",
      },
    },
  };

  return (
    <section id="about" className="py-24 md:py-32 bg-muted text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(61,90,254,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(61,90,254,0.03)_1px,transparent_1px)] bg-[length:80px_80px] z-0" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div className="md:order-2" variants={itemVariants}>
            <Image
              src="/milk-pouring.jpg"
              alt="Milk Pouring"
              width={600}
              height={400}
              className="rounded-2xl shadow-2xl shadow-black/10"
              style={{ objectFit: "cover", width: "100%", height: "auto" }}
            />
          </motion.div>
          <motion.div className="md:order-1" variants={itemVariants}>
            <h2 className="text-[clamp(2rem, 5vw, 3.5rem)] font-lexend font-bold mb-4">
              Our Story
            </h2>
            <p className="text-[clamp(1rem, 2vw, 1.25rem)] font-inter mb-6">
              Milk Fresh was founded with a simple mission: to provide families
              in Bangalore with access to 100% shudd milk at an affordable
              price. We believe that everyone deserves the best, and we're
              committed to delivering freshness and quality every day.
            </p>
            <p className="text-[clamp(1rem, 2vw, 1.25rem)] font-inter">
              From our farms to your table, we ensure every step is taken with
              utmost care and attention to detail.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// ========================= PRODUCTS SECTION COMPONENT =========================
const ProductsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeInOut",
      },
    },
  };

  const products = [
    {
      name: "Fresh Milk",
      description: "Our signature product, 100% shudd and delivered fresh daily.",
      image: "/fresh-milk.jpg",
    },
    {
      name: "Paneer",
      description: "Made from our fresh milk, our paneer is soft and delicious.",
      image: "/paneer.jpg",
    },
    {
      name: "Ghee",
      description: "Pure and aromatic ghee made with traditional methods.",
      image: "/ghee.jpg",
    },
  ];

  return (
    <section id="products" className="py-24 md:py-32 bg-black text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(61,90,254,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(61,90,254,0.03)_1px,transparent_1px)] bg-[length:60px_60px] z-0" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-[clamp(2rem, 5vw, 3.5rem)] font-lexend font-bold mb-8 text-center">
          Our Products
        </h2>
        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {products.map((product, index) => (
            <motion.div
              key={index}
              className="bg-muted rounded-2xl shadow-2xl shadow-black/10 overflow-hidden"
              variants={itemVariants}
            >
              <Image
                src={product.image}
                alt={product.name}
                width={500}
                height={300}
                className="w-full h-48 object-cover"
                style={{ objectFit: "cover", width: "100%", height: "auto" }}
              />
              <div className="p-4">
                <h3 className="text-[clamp(1.5rem, 3vw, 2rem)] font-lexend font-semibold mb-2">
                  {product.name}
                </h3>
                <p className="text-[clamp(1rem, 2vw, 1.25rem)] font-inter">
                  {product.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// ========================= TESTIMONIALS SECTION COMPONENT =========================
const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeInOut",
      },
    },
  };

  const testimonials = [
    {
      name: "Priya Sharma",
      text: "Milk Fresh has been a lifesaver for our family. The milk is always fresh and the kids love it!",
      image: "/person1.jpg",
    },
    {
      name: "Rahul Verma",
      text: "I'm impressed with the quality and consistency of Milk Fresh. It's the only milk I trust for my family.",
      image: "/person2.jpg",
    },
    {
      name: "Sneha Patel",
      text: "The paneer is so soft and delicious! I use it in all my Indian dishes now.",
      image: "/person3.jpg",
    },
  ];

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-muted text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(61,90,254,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(61,90,254,0.03)_1px,transparent_1px)] bg-[length:80px_80px] z-0" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-[clamp(2rem, 5vw, 3.5rem)] font-lexend font-bold mb-8 text-center">
          What Our Customers Say
        </h2>
        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="bg-black rounded-2xl shadow-2xl shadow-black/10 p-6"
              variants={itemVariants}
            >
              <div className="flex items-center mb-4">
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  width={60}
                  height={60}
                  className="rounded-full mr-4"
                  style={{ objectFit: "cover", width: "60px", height: "60px" }}
                />
                <h4 className="text-[clamp(1rem, 2vw, 1.25rem)] font-lexend font-semibold">
                  {testimonial.name}
                </h4>
              </div>
              <p className="text-[clamp(1rem, 2vw, 1.25rem)] font-inter">
                {testimonial.text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// ========================= CTA SECTION COMPONENT =========================
const CTASection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section className="py-24 md:py-32 bg-primary text-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.h2
          className="text-[clamp(2rem, 5vw, 3.5rem)] font-lexend font-bold mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0, transition: { duration: 0.5 } } : { opacity: 0, y: 30 }}
        >
          Experience the Freshness Today!
        </motion.h2>
        <motion.div
          className="flex justify-center space-x-4"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } } : { opacity: 0, y: 30 }}
        >
          <Link href="/products" className="bg-black text-primary py-3 px-6 rounded-full font-bold hover:scale-105 transition-transform duration-300 shadow-md">
            Order Now
          </Link>
          <Link href="/contact" className="bg-white text-black py-3 px-6 rounded-full font-bold hover:scale-105 transition-transform duration-300 shadow-md">
            Contact Us
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

// ========================= MAIN PAGE COMPONENT =========================
export default function Page() {
  return (
    <div className="bg-black">
      <HeroSection />
      <AboutSection />
      <ProductsSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}
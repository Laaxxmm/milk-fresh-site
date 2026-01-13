"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import {
  Droplets,
  Cheese,
  CircleHelp,
  Leaf,
  Sprout,
  Edit,
  CircleArrowLeft,
  TriangleAlert,
  MessageCircleQuestion,
  Factory,
  Cone,
  ShoppingCart,
  Package,
  Truck,
  Sunrise,
  Cow,
  Percent,
  Heart,
  Lightbulb,
  Scale,
  CheckCircle,
  Utensils,
  Box,
  Waves,
} from "lucide-react";

// =================================================================================================
// FLOATING SHAPE COMPONENT (3D)
// =================================================================================================

// =================================================================================================
// PRODUCT CARD COMPONENT
// =================================================================================================
const ProductCard = ({ product }: { product: { name: string; description: string; image: string; benefits: string[] } }) => {
  return (
    <motion.div
      className="bg-muted rounded-2xl shadow-2xl shadow-black/10 p-6 hover:scale-105 transition-transform duration-300"
      whileHover={{ y: -5 }}
    >
      <Image
        src={product.image}
        alt={product.name}
        width={500}
        height={300}
        className="rounded-xl object-cover aspect-video mb-4"
      />
      <h3 className="text-2xl font-lexend text-white mb-2">{product.name}</h3>
      <p className="text-white/70 mb-4">{product.description}</p>
      <ul>
        {product.benefits.map((benefit, index) => (
          <li key={index} className="text-white/70 flex items-center mb-1">
            <CheckCircle className="mr-2 text-primary" size={16} />
            {benefit}
          </li>
        ))}
      </ul>
      <button className="bg-primary text-black px-4 py-2 rounded-full hover:bg-secondary transition-colors duration-300">
        Add to Cart <ShoppingCart size={16} className="inline-block ml-2" />
      </button>
    </motion.div>
  );
};

// =================================================================================================
// PRODUCT SECTION COMPONENT
// =================================================================================================
const ProductSection = ({ title, products }: { title: string; products: any[] }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const sectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut", staggerChildren: 0.2 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeInOut" } },
  };

  return (
    <section className="py-24 md:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-[clamp(2rem,5vw,3.5rem)] font-lexend text-white mb-12"
          variants={sectionVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {title}
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={sectionVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {products.map((product) => (
            <motion.div key={product.name} variants={cardVariants}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// =================================================================================================
// PRODUCT BENEFITS SECTION
// =================================================================================================
const ProductBenefits = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const sectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut", staggerChildren: 0.2 } },
  };

  const benefitVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeInOut" } },
  };

  const benefits = [
    { icon: Sunrise, text: "Freshly sourced every morning" },
    { icon: Cow, text: "From healthy, grass-fed cows" },
    { icon: Percent, text: "100% Shudd" },
    { icon: Heart, text: "Rich in essential nutrients" },
    { icon: Lightbulb, text: "Supports overall well-being" },
    { icon: Scale, text: "Carefully processed and packed" },
  ];

  return (
    <section className="py-24 md:py-32 bg-muted" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-[clamp(2rem,5vw,3.5rem)] font-lexend text-white mb-12 text-center"
          variants={sectionVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          The Goodness Inside
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={sectionVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              className="bg-black/20 backdrop-blur-md rounded-2xl p-6 flex flex-col items-center justify-center text-center"
              variants={benefitVariants}
            >
              <benefit.icon className="text-primary mb-4 w-8 h-8" />
              <p className="text-white">{benefit.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// =================================================================================================
// PAGE COMPONENT
// =================================================================================================
export default function Page() {
  const milkProducts = [
    {
      name: "Milk Fresh Shudd Milk",
      description: "Our signature fresh milk, sourced directly from local farms. 100% Shudd",
      image: "/milk.jpg",
      benefits: ["High in calcium", "Rich in protein", "Supports bone health"],
    },
    {
      name: "Milk Fresh Organic Milk",
      description: "Certified organic milk, produced with sustainable farming practices.",
      image: "/organic_milk.jpg",
      benefits: ["No pesticides or herbicides", "Environmentally friendly", "Naturally nutritious"],
    },
    {
      name: "Milk Fresh Toned Milk",
      description: "Low-fat milk option for a healthy lifestyle.",
      image: "/toned_milk.jpg",
      benefits: ["Low in fat", "Supports weight management", "Good source of calcium"],
    },
  ];

  const yogurtProducts = [
    {
      name: "Milk Fresh Classic Yogurt",
      description: "Creamy and delicious yogurt, perfect for breakfast or a snack.",
      image: "/classic_yogurt.jpg",
      benefits: ["Probiotic-rich", "Supports gut health", "Good source of protein"],
    },
    {
      name: "Milk Fresh Fruit Yogurt",
      description: "Yogurt with real fruit pieces, a tasty and healthy treat.",
      image: "/fruit_yogurt.jpg",
      benefits: ["Delicious and nutritious", "Variety of flavors", "Good source of vitamins"],
    },
  ];

  const gheeProducts = [
    {
      name: "Milk Fresh Ghee",
      description: "Pure and aromatic ghee, made using traditional methods.",
      image: "/ghee.jpg",
      benefits: ["Rich in flavor", "Healthy fats", "Traditional recipe"],
    },
  ];

  const paneerProducts = [
    {
      name: "Milk Fresh Paneer",
      description: "Fresh and soft paneer, perfect for a variety of dishes.",
      image: "/paneer.jpg",
      benefits: ["High in protein", "Versatile ingredient", "Freshly made"],
    },
  ];

  return (
    <main className="bg-black text-white min-h-screen overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(61,90,254,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(61,90,254,0.03)_1px,transparent_1px)] bg-[length:80px_80px]" />
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-[clamp(3rem, 8vw, 6rem)] font-lexend mb-4">Our Products</h1>
          <p className="text-white/70 text-[clamp(1rem, 2vw, 1.25rem)]">
            Discover the freshness and purity of Milk Fresh's dairy products. Made with love and care for your family's health.
          </p>
        </div>
      </section>

      <ProductSection title="Our Milk" products={milkProducts} />
      <ProductSection title="Our Yogurt" products={yogurtProducts} />
      <ProductSection title="Our Ghee" products={gheeProducts} />
      <ProductSection title="Our Paneer" products={paneerProducts} />

      <ProductBenefits />

      <section className="py-24 md:py-32 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-lexend text-white mb-8">Ready to order?</h2>
          <Link
            href="/contact"
            className="bg-primary text-black px-8 py-3 rounded-full hover:bg-secondary transition-colors duration-300 inline-block"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </main>
  );
}
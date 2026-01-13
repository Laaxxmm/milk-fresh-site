"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, Linkedin, CircleHelp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// =========================================================================
// SUB-COMPONENT: ContactForm
// =========================================================================
const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic form validation
    if (!name || !email || !message) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setName("");
        setEmail("");
        setMessage("");
      } else {
        console.error("Form submission failed:", response.statusText);
        alert("Form submission failed. Please try again later.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("An error occurred. Please try again later.");
    }
  };

  return (
    <motion.div
      className="bg-muted rounded-2xl shadow-2xl shadow-black/10 p-8 md:p-12"
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
      }}
    >
      <h3 className="text-2xl font-lexend font-semibold text-white mb-6">Send us a message</h3>
      {isSubmitted ? (
        <p className="text-green-400">Thank you for your message! We'll get back to you soon.</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="name" className="block text-white text-sm font-bold mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline bg-black/50 border-border text-white"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block text-white text-sm font-bold mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline bg-black/50 border-border text-white"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="mb-6">
            <label htmlFor="message" className="block text-white text-sm font-bold mb-2">
              Message
            </label>
            <textarea
              id="message"
              rows={4}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline bg-black/50 border-border text-white"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            ></textarea>
          </div>
          <button
            type="submit"
            className="bg-primary hover:bg-accent text-black font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition-colors duration-300"
          >
            Submit
          </button>
        </form>
      )}
    </motion.div>
  );
};

// =========================================================================
// SUB-COMPONENT: ContactInfo
// =========================================================================
const ContactInfo = () => {
  return (
    <motion.div
      className="space-y-6"
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.2 } },
      }}
    >
      <div className="flex items-center space-x-4">
        <MapPin className="text-primary h-6 w-6" />
        <div className="text-white">
          <h4 className="font-semibold">Address</h4>
          <p className="text-sm text-gray-400">
            123 Farm Road, Bangalore, KA 560001
          </p>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <Phone className="text-primary h-6 w-6" />
        <div className="text-white">
          <h4 className="font-semibold">Phone</h4>
          <p className="text-sm text-gray-400">+91 9876543210</p>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <Mail className="text-primary h-6 w-6" />
        <div className="text-white">
          <h4 className="font-semibold">Email</h4>
          <p className="text-sm text-gray-400">info@milkfresh.com</p>
        </div>
      </div>
    </motion.div>
  );
};

// =========================================================================
// SUB-COMPONENT: SocialMedia
// =========================================================================
const SocialMedia = () => {
  return (
    <motion.div
      className="flex space-x-4"
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.4 } },
      }}
    >
      <Link href="#" className="text-white hover:text-primary transition-colors duration-300">
        <Instagram className="h-6 w-6" />
      </Link>
      <Link href="#" className="text-white hover:text-primary transition-colors duration-300">
        <Facebook className="h-6 w-6" />
      </Link>
      <Link href="#" className="text-white hover:text-primary transition-colors duration-300">
        <Twitter className="h-6 w-6" />
      </Link>
      <Link href="#" className="text-white hover:text-primary transition-colors duration-300">
        <Linkedin className="h-6 w-6" />
      </Link>
    </motion.div>
  );
};

// =========================================================================
// MAIN PAGE COMPONENT: Page
// =========================================================================
const Page = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.15,
      },
    },
  };

  return (
    <div className="bg-black text-white min-h-screen">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(61,90,254,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(61,90,254,0.03)_1px,transparent_1px)] bg-[length:60px_60px] z-0" />

      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <motion.div
            ref={ref}
            className="grid grid-cols-1 md:grid-cols-2 gap-12"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <ContactForm />
            <div>
              <ContactInfo />
              <div className="mt-8">
                <h3 className="text-xl font-lexend font-semibold text-white mb-4">Connect with us</h3>
                <SocialMedia />
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Page;
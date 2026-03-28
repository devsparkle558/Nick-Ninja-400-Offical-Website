import React from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const HERO_IMAGE = "https://media.base44.com/images/public/user_6887751b1977d258885770a9/1834af073_image.png";

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Ninja Nick with Ninja 400 and Camaro"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-16 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="font-body text-sm md:text-base tracking-widest uppercase text-primary mb-4">
            Content Creator &bull; Rider &bull; Car Enthusiast
          </p>
          <h1 className="font-heading text-7xl md:text-9xl lg:text-[10rem] leading-none text-white">
            NINJA
            <br />
            <span className="text-primary">NICK</span>
          </h1>
          <p className="font-body text-lg md:text-xl text-white/70 mt-6 max-w-lg">
            Kawasaki Ninja 400 &bull; Chevy Camaro SS &bull; Ride Safe
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-10 flex gap-4 flex-wrap"
        >
          <a
            href="https://ninja-nicks-merch.printify.me"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-primary text-primary-foreground font-body font-semibold text-sm uppercase tracking-wider rounded-full hover:bg-primary/90 transition-colors"
          >
            Shop Merch
          </a>
          <a
            href="https://www.tiktok.com/@ninjanick400"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 border border-white/30 text-white font-body font-semibold text-sm uppercase tracking-wider rounded-full hover:bg-white/10 transition-colors"
          >
            Watch on TikTok
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <ChevronDown className="w-6 h-6 text-white/50" />
      </motion.div>
    </section>
  );
}
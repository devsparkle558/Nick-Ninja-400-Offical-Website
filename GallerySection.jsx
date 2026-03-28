import React from "react";
import { motion } from "framer-motion";

const GALLERY_ITEMS = [
  {
    src: "https://media.base44.com/images/public/user_6887751b1977d258885770a9/1834af073_image.png",
    title: "NINJA 400 & CAMARO",
    subtitle: "The full lineup",
  },
  {
    src: "https://media.base44.com/images/public/user_6887751b1977d258885770a9/6b8560705_image.png",
    title: "THE CAMARO",
    subtitle: "Chevy Camaro SS in Rapid Blue",
  },
  {
    src: "https://media.base44.com/images/public/user_6887751b1977d258885770a9/479401eb5_image.png",
    title: "GARAGE VIBES",
    subtitle: "Where the magic happens",
  },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="py-24 px-6 md:px-16 lg:px-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <p className="font-body text-sm tracking-widest uppercase text-primary mb-3">The Rides</p>
        <h2 className="font-heading text-5xl md:text-7xl text-foreground">MY GARAGE</h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto">
        {GALLERY_ITEMS.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="group relative aspect-[3/4] overflow-hidden rounded-xl cursor-pointer"
          >
            <img
              src={item.src}
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="font-heading text-3xl md:text-4xl text-white">{item.title}</h3>
              <p className="font-body text-sm text-white/60 mt-1">{item.subtitle}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
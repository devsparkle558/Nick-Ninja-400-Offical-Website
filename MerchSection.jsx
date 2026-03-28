import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Star } from "lucide-react";

const MERCH_ITEMS = [
  {
    name: "Ride Safe Hoodie",
    price: "$49.87",
    rating: 5,
    reviews: 1,
    image: "https://images-api.printify.com/mockup/6792770b830e316501011ce5/32920/98424/ride-safe-hoodie.jpg?camera_label=front&revision=1737652019521&s=1024",
    url: "https://ninja-nicks-merch.printify.me/product/17375602/ride-safe-hoodie",
  },
  {
    name: "Ride Safe Hoodie",
    price: "$49.99",
    rating: 4.33,
    reviews: 3,
    image: "https://images-api.printify.com/mockup/6749e95c0f86b6f5ec107f4e/32910/98426/ride-safe-hoodie.jpg?camera_label=back-2&revision=1742317361695&s=1024",
    url: "https://ninja-nicks-merch.printify.me/product/15843479/ride-safe-hoodie",
  },
  {
    name: "Ride Safe Tee",
    price: "$26.99",
    rating: 5,
    reviews: 1,
    image: "https://images-api.printify.com/mockup/6749e95d0f86b6f5ec107f4f/12100/102006/ride-safe-tee.jpg?camera_label=back-2&revision=1734062415792&s=1024",
    url: "https://ninja-nicks-merch.printify.me/product/15843474/ride-safe-tee",
  },
  {
    name: "Ride Safe Long Sleeve",
    price: "$34.99",
    rating: 5,
    reviews: 1,
    image: "https://images-api.printify.com/mockup/6749e95d0f86b6f5ec107f50/33791/105264/ride-safe-long-sleeve-shirt.jpg?camera_label=front&revision=1734062296439&s=1024",
    url: "https://ninja-nicks-merch.printify.me/product/15843473/ride-safe-long-sleeve-shirt",
  },
];

export default function MerchSection() {
  return (
    <section id="merch" className="py-24 px-6 md:px-16 lg:px-24 bg-card/50">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <p className="font-body text-sm tracking-widest uppercase text-primary mb-3">Ride Safe</p>
        <h2 className="font-heading text-5xl md:text-7xl text-foreground">OFFICIAL MERCH</h2>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {MERCH_ITEMS.map((item, i) => (
          <motion.a
            key={i}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group bg-card rounded-xl overflow-hidden border border-border hover:border-primary/40 transition-all duration-300"
          >
            <div className="aspect-square overflow-hidden bg-white">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-body font-semibold text-foreground">{item.name}</h3>
                <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, si) => (
                    <Star
                      key={si}
                      className={`w-3.5 h-3.5 ${si < Math.round(item.rating) ? "text-yellow-500 fill-yellow-500" : "text-muted-foreground/30"}`}
                    />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">({item.reviews})</span>
              </div>
              <p className="font-heading text-2xl text-primary mt-3">{item.price}</p>
            </div>
          </motion.a>
        ))}
      </div>

      <div className="text-center mt-12">
        <a
          href="https://ninja-nicks-merch.printify.me"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground font-body font-semibold text-sm uppercase tracking-wider rounded-full hover:bg-primary/90 transition-colors"
        >
          View All Merch
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
}
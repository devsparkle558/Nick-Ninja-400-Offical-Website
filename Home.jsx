import React from "react";
import Navbar from "../components/landing/Navbar";
import HeroSection from "../components/landing/HeroSection";
import GallerySection from "../components/landing/GallerySection";
import MerchSection from "../components/landing/MerchSection";
import SocialSection from "../components/landing/SocialSection";
import ChatBot from "../components/landing/ChatBot";
import Footer from "../components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <GallerySection />
      <MerchSection />
      <SocialSection />
      <Footer />
      <ChatBot />
    </div>
  );
}
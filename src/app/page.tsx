"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ButtonIcon } from "@/components/ui/ButtonIcon";
import { SITE_CONFIG } from "@/lib/utils";
import ModernCarousel from "@/components/ui/ModernCarousel";
import FeatureCard from "@/components/ui/FeatureCard";
import { Heart, Users, ArrowRight, HandHeart, Calendar, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
          <motion.div
            className="inline-flex items-center bg-yellow-50 text-green-800 rounded-full px-6 py-3 text-sm font-medium border border-yellow-100/50 shadow-sm"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
          >
            <Users className="w-4 h-4 mr-2 text-green-600" />
            Cooperativa de Crédito y Ahorro
          </motion.div>            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              <span className="text-gray-900">Cooperativa </span>
              <span className="text-green-600">
                {SITE_CONFIG.name}
              </span>
            </h1>

            <motion.p
              className="mx-auto max-w-2xl text-xl text-gray-600 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              Tu cooperativa de confianza. Acompañamos a nuestros socios en cada etapa de su vida 
              con productos financieros diseñados para cumplir tus objetivos personales y profesionales.
            </motion.p>
          </motion.div>

        </div>
      </section>

      {/* Carousel Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-6"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Beneficios de ser Socio
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Como cooperativa, nuestro objetivo principal es acompañarte en cada etapa de tu vida
          </p>
        </motion.div>

        <ModernCarousel />
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-6"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Valores Cooperativos
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Basados en principios de solidaridad, desarrollamos servicios que fomentan el bienestar socioeconómico
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            icon={<Users />}
            title="Ayuda Mutua"
            description="Trabajamos juntos para el beneficio común de todos nuestros socios."
            delay={0}
          />
          <FeatureCard
            icon={<Heart />}
            title="Solidaridad"
            description="Promovemos el bienestar social y económico de la comunidad."
            delay={0.2}
          />
          <FeatureCard
            icon={<HandHeart />}
            title="Responsabilidad Social"
            description="Comprometidos con el desarrollo de actividades sociales, culturales y educativas."
            delay={0.4}
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-yellow-200 rounded-3xl p-6 text-center text-gray-900 relative overflow-hidden shadow-2xl"
        >
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
              <defs>
                <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="gray" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#grid)" />
            </svg>
          </div>

          <div className="relative z-10">
            <motion.h2
              className="text-3xl md:text-4xl font-bold mb-4"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              ¿Listo para ser parte de nuestra familia cooperativa?
            </motion.h2>
            <motion.p
              className="text-xl mb-4 opacity-90"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Únete a miles de socios que han mejorado su calidad de vida con nuestros servicios
            </motion.p>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <ButtonIcon 
                variant="secondary" 
                size="lg"
                className="bg-gray-900 text-white hover:bg-gray-800 hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl"
                rightIcon={<ArrowRight className="w-5 h-5" />}
              >
                Asociate Ahora
              </ButtonIcon>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* News Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Últimas Noticias
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Mantente informado sobre las novedades y eventos de nuestra cooperativa
          </p>
        </motion.div>

        <NewsCarousel />
      </section>
    </div>
  );
}

// News Carousel Component
const NewsCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const newsItems = [
    {
      id: 1,
      title: "Aniversario de la cooperativa",
      excerpt: "Nos complace anunciar la gran cena show por el aniversario de la cooperativa el 19 de noviembre del 2025",
      date: "15 de Agosto, 2025",
      image: "/api/placeholder/400/250",
      category: "Evento"
    },
    {
      id: 2,
      title: "Aniversario de la cooperativa",
      excerpt: "Nos complace anunciar la gran cena show por el aniversario de la cooperativa el 19 de noviembre del 2025",
      date: "10 de Agosto, 2025",
      image: "/api/placeholder/400/250",
      category: "Evento"
    },
    {
      id: 3,
      title: "Aniversario de la cooperativa",
      excerpt: "Nos complace anunciar la gran cena show por el aniversario de la cooperativa el 19 de noviembre del 2025",
      date: "05 de Agosto, 2025",
      image: "/api/placeholder/400/250",
      category: "Evento"
    },
    {
      id: 4,
      title: "Aniversario de la cooperativa",
      excerpt: "Nos complace anunciar la gran cena show por el aniversario de la cooperativa el 19 de noviembre del 2025",
      date: "01 de Agosto, 2025",
      image: "/api/placeholder/400/250",
      category: "Evento"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.max(1, newsItems.length - 2));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.max(1, newsItems.length - 2)) % Math.max(1, newsItems.length - 2));
  };

  return (
    <div className="relative">
      <div className="overflow-hidden">
        <motion.div
          className="flex gap-6"
          animate={{ x: -currentSlide * (100 / 3) + "%" }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          {newsItems.map((news, index) => (
            <motion.div
              key={news.id}
              className="min-w-[calc(33.333%-1rem)] bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden"
              whileHover={{ y: -5 }}
            >
              <div className="aspect-video bg-gray-200 relative overflow-hidden">
                <div className="w-full h-full bg-yellow-100 flex items-center justify-center">
                  <Calendar className="w-12 h-12 text-green-600" />
                </div>
                <div className="absolute top-4 left-4">
                  <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {news.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center text-gray-500 text-sm mb-3">
                  <Clock className="w-4 h-4 mr-2" />
                  {news.date}
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {news.title}
                </h3>
                
                <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                  {news.excerpt}
                </p>
                
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <button className="text-green-600 hover:text-green-700 font-medium text-sm flex items-center group">
                    Leer más
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center text-gray-600 hover:text-green-600 hover:bg-green-50"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center text-gray-600 hover:text-green-600 hover:bg-green-50"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Indicators */}
      <div className="flex justify-center mt-6 space-x-2">
        {Array.from({ length: Math.max(1, newsItems.length - 2) }).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              currentSlide === index
                ? 'bg-green-600 scale-110'
                : 'bg-gray-300 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

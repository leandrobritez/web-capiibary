"use client";

import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CarouselItem {
  id: number;
  title: string;
  description: string;
  color: string;
}

const carouselItems: CarouselItem[] = [
  {
    id: 1,
    title: "Créditos Accesibles",
    description: "Soluciones de financiamiento con tasas preferenciales para socios",
    color: "bg-yellow-50",
  },
  {
    id: 2,
    title: "Ahorros Rentables",
    description: "Productos de ahorro que generan rendimientos atractivos",
    color: "bg-green-50",
  },
  {
    id: 3,
    title: "Educación Financiera",
    description: "Programas educativos para mejorar tu bienestar económico",
    color: "bg-white",
  },
];

export default function ModernCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
  }, [emblaApi, onSelect]);

  // Auto-scroll
  useEffect(() => {
    if (!emblaApi) return;
    const autoScroll = setInterval(() => {
      emblaApi.scrollNext();
    }, 4000);

    return () => clearInterval(autoScroll);
  }, [emblaApi]);

  return (
    <div className="relative overflow-hidden rounded-3xl bg-white shadow-2xl border border-yellow-100/50 backdrop-blur-sm">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-yellow-400"></div>
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-yellow-100/30 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-green-100/30 rounded-full blur-3xl"></div>
      
      <div className="embla" ref={emblaRef}>
        <div className="embla__container flex">
          {carouselItems.map((item, index) => (
            <motion.div
              key={item.id}
              className="embla__slide flex-none w-full"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className={cn("h-80 flex items-center justify-center p-8 relative", item.color)}>
                {/* Card accent */}
                <div className="absolute top-6 left-6 w-12 h-12 bg-yellow-400/10 rounded-2xl"></div>
                <div className="absolute bottom-6 right-6 w-8 h-8 bg-green-400/15 rounded-xl"></div>
                
                <div className="text-center space-y-6 relative z-10">
                  <motion.h3
                    className="text-3xl font-bold text-gray-800"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    {item.title}
                  </motion.h3>
                  <motion.p
                    className="text-gray-600 max-w-md mx-auto text-lg leading-relaxed"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    {item.description}
                  </motion.p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Navigation Buttons */}
      <button
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all duration-200 hover:scale-110"
        onClick={scrollPrev}
        aria-label="Anterior"
      >
        <ChevronLeft className="w-6 h-6 text-green-600" />
      </button>

      <button
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all duration-200 hover:scale-110"
        onClick={scrollNext}
        aria-label="Siguiente"
      >
        <ChevronRight className="w-6 h-6 text-green-600" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {carouselItems.map((_, index) => (
          <button
            key={index}
            className={cn(
              "w-3 h-3 rounded-full transition-all duration-300",
              selectedIndex === index
                ? "bg-green-600 scale-125"
                : "bg-white/50 hover:bg-white/70"
            )}
            onClick={() => emblaApi?.scrollTo(index)}
            aria-label={`Ir a slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
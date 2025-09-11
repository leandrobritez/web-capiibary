"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ButtonIcon } from "@/components/ui/ButtonIcon";
import FeatureCard from "@/components/ui/FeatureCard";
import { CreditCard, PiggyBank, ArrowRight, TrendingUp, Shield, Clock } from "lucide-react";

export default function ServiciosPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-6 mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
            Nuestros <span className="bg-gradient-to-r from-green-500 to-green-600 bg-clip-text text-transparent">Servicios</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ofrecemos soluciones financieras diseñadas para ayudarte a alcanzar tus metas económicas
            con seguridad y confianza.
          </p>
        </motion.div>

        {/* Servicios principales */}
        <div className="grid gap-8 md:grid-cols-2 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-8 border border-green-100 hover:shadow-xl transition-shadow"
          >
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center">
                <CreditCard className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Créditos</h2>
                <p className="text-gray-600">Financiamiento personalizado</p>
              </div>
            </div>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Accede a créditos personales, hipotecarios y comerciales con las mejores tasas del mercado.
              Procesos rápidos y requisitos flexibles.
            </p>
            <Link href="/servicios/creditos">
              <ButtonIcon
                variant="default"
                rightIcon={<ArrowRight className="w-5 h-5" />}
              >
                Ver Créditos
              </ButtonIcon>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 border border-blue-100 hover:shadow-xl transition-shadow"
          >
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center">
                <PiggyBank className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Ahorros</h2>
                <p className="text-gray-600">Haz crecer tu dinero</p>
              </div>
            </div>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Cuentas de ahorro con rendimientos competitivos y inversiones seguras para
              hacer crecer tu patrimonio.
            </p>
            <Link href="/servicios/ahorros">
              <ButtonIcon
                variant="outline"
                className="border-blue-500 text-blue-600 hover:bg-blue-50"
                rightIcon={<ArrowRight className="w-5 h-5" />}
              >
                Ver Ahorros
              </ButtonIcon>
            </Link>
          </motion.div>
        </div>

        {/* Características adicionales */}
        <div className="grid gap-8 md:grid-cols-3 mb-16">
          <FeatureCard
            icon={<TrendingUp />}
            title="Mejores Tasas"
            description="Ofrecemos las tasas más competitivas del mercado tanto para créditos como para ahorros."
            delay={0}
          />
          <FeatureCard
            icon={<Shield />}
            title="Seguridad Garantizada"
            description="Todos nuestros servicios cuentan con la máxima seguridad y están respaldados por el sistema financiero."
            delay={0.2}
          />
          <FeatureCard
            icon={<Clock />}
            title="Procesos Rápidos"
            description="Aprobaciones en tiempo récord. La mayoría de solicitudes se procesan en menos de 24 horas."
            delay={0.4}
          />
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-12 text-white"
        >
          <h3 className="text-3xl font-bold mb-4">¿Necesitas asesoría personalizada?</h3>
          <p className="text-xl mb-6 opacity-90">
            Nuestros expertos están listos para ayudarte a encontrar la mejor solución financiera.
          </p>
          <Link href="/contact">
            <ButtonIcon
              variant="secondary"
              size="lg"
              className="bg-white text-green-600 hover:bg-gray-50"
              rightIcon={<ArrowRight className="w-5 h-5" />}
            >
              Contactar Asesor
            </ButtonIcon>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}

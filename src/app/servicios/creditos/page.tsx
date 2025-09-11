"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ButtonIcon } from "@/components/ui/ButtonIcon";
import FeatureCard from "@/components/ui/FeatureCard";
import { CreditCard, Home, Building, User, CheckCircle, ArrowRight, Calculator } from "lucide-react";

export default function CreditosPage() {
  const creditTypes = [
    {
      icon: <User />,
      title: "Crédito Personal",
      description: "Para tus proyectos personales, vacaciones o emergencias.",
      features: ["Hasta $50,000", "Tasa desde 12% anual", "Plazo hasta 60 meses"],
      color: "green"
    },
    {
      icon: <Home />,
      title: "Crédito Hipotecario",
      description: "Compra tu casa propia con las mejores condiciones.",
      features: ["Hasta 90% del valor", "Tasa desde 8% anual", "Plazo hasta 30 años"],
      color: "blue"
    },
    {
      icon: <Building />,
      title: "Crédito Comercial",
      description: "Impulsa tu negocio con capital de trabajo.",
      features: ["Hasta $500,000", "Tasa desde 10% anual", "Plazo hasta 10 años"],
      color: "purple"
    }
  ];

  const benefits = [
    "Aprobación en 24 horas",
    "Sin comisión por apertura",
    "Pagos anticipados sin penalización",
    "Asesoría personalizada gratuita",
    "Proceso 100% digital",
    "Seguros incluidos"
  ];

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
          <div className="inline-flex items-center bg-green-100 text-green-800 rounded-full px-4 py-2 text-sm font-medium mb-4">
            <CreditCard className="w-4 h-4 mr-2" />
            Créditos Capiibary
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
            Créditos <span className="bg-gradient-to-r from-green-500 to-green-600 bg-clip-text text-transparent">Flexibles</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Obtén el financiamiento que necesitas con tasas preferenciales, procesos rápidos 
            y términos flexibles adaptados a tu perfil financiero.
          </p>
          <ButtonIcon
            size="lg"
            leftIcon={<Calculator className="w-5 h-5" />}
            rightIcon={<ArrowRight className="w-5 h-5" />}
          >
            Simular Crédito
          </ButtonIcon>
        </motion.div>

        {/* Tipos de Crédito */}
        <div className="grid gap-8 md:grid-cols-3 mb-16">
          {creditTypes.map((credit, index) => (
            <motion.div
              key={credit.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`bg-gradient-to-br from-${credit.color}-50 to-white rounded-2xl p-8 border border-${credit.color}-100 hover:shadow-xl transition-all duration-300 hover:scale-105`}
            >
              <div className={`w-16 h-16 bg-${credit.color}-500 rounded-2xl flex items-center justify-center mb-6`}>
                <div className="text-white text-2xl">
                  {credit.icon}
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{credit.title}</h3>
              <p className="text-gray-600 mb-6">{credit.description}</p>
              <ul className="space-y-2 mb-6">
                {credit.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <ButtonIcon
                variant="outline"
                className={`border-${credit.color}-500 text-${credit.color}-600 hover:bg-${credit.color}-50 w-full`}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Solicitar Ahora
              </ButtonIcon>
            </motion.div>
          ))}
        </div>

        {/* Beneficios */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-gray-50 rounded-2xl p-8 md:p-12 mb-16"
        >
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            ¿Por qué elegir nuestros créditos?
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-center space-x-3"
              >
                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                <span className="text-gray-700 font-medium">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Proceso de Solicitud */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Proceso Simple y Rápido</h2>
          <div className="grid gap-8 md:grid-cols-4">
            {[
              { step: "1", title: "Solicita", description: "Completa el formulario online" },
              { step: "2", title: "Evalúa", description: "Revisamos tu perfil crediticio" },
              { step: "3", title: "Aprueba", description: "Respuesta en 24 horas" },
              { step: "4", title: "Recibe", description: "Dinero en tu cuenta bancaria" }
            ].map((process, index) => (
              <motion.div
                key={process.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white text-xl font-bold mb-4 mx-auto">
                  {process.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{process.title}</h3>
                <p className="text-gray-600 text-sm">{process.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Final */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-12 text-white"
        >
          <h3 className="text-3xl font-bold mb-4">¿Listo para solicitar tu crédito?</h3>
          <p className="text-xl mb-6 opacity-90">
            Nuestros asesores te ayudarán a encontrar el crédito perfecto para ti.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ButtonIcon
              variant="secondary"
              size="lg"
              className="bg-white text-green-600 hover:bg-gray-50"
              leftIcon={<Calculator className="w-5 h-5" />}
            >
              Simular Crédito
            </ButtonIcon>
            <Link href="/contact">
              <ButtonIcon
                variant="ghost"
                size="lg"
                className="border-2 border-white text-white hover:bg-white hover:text-green-600"
                rightIcon={<ArrowRight className="w-5 h-5" />}
              >
                Hablar con Asesor
              </ButtonIcon>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

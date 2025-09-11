"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ButtonIcon } from "@/components/ui/ButtonIcon";
import FeatureCard from "@/components/ui/FeatureCard";
import { PiggyBank, TrendingUp, Shield, Clock, Star, CheckCircle, ArrowRight, Calculator } from "lucide-react";

export default function AhorrosPage() {
  const savingsTypes = [
    {
      icon: <PiggyBank />,
      title: "Cuenta de Ahorros Básica",
      description: "Ideal para comenzar a ahorrar con total flexibilidad.",
      features: ["Sin monto mínimo", "Tasa 3.5% anual", "Retiros ilimitados"],
      rate: "3.5%",
      color: "blue"
    },
    {
      icon: <TrendingUp />,
      title: "Cuenta de Ahorros Plus",
      description: "Mayor rendimiento para balances más altos.",
      features: ["Monto mínimo $10,000", "Tasa 5.2% anual", "Beneficios adicionales"],
      rate: "5.2%",
      color: "green"
    },
    {
      icon: <Star />,
      title: "Inversión a Plazo Fijo",
      description: "Maximiza tus ganancias con inversiones seguras.",
      features: ["Desde $5,000", "Hasta 8.5% anual", "Plazos flexibles"],
      rate: "8.5%",
      color: "purple"
    }
  ];

  const benefits = [
    "Rendimientos competitivos garantizados",
    "Sin comisiones por mantenimiento",
    "Seguro de depósitos incluido",
    "Acceso 24/7 a tu dinero",
    "App móvil gratuita",
    "Asesoría financiera personalizada"
  ];

  const investmentOptions = [
    { period: "3 meses", rate: "4.5%", minAmount: "$5,000" },
    { period: "6 meses", rate: "6.0%", minAmount: "$10,000" },
    { period: "12 meses", rate: "7.5%", minAmount: "$15,000" },
    { period: "24 meses", rate: "8.5%", minAmount: "$25,000" }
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
          <div className="inline-flex items-center bg-blue-100 text-blue-800 rounded-full px-4 py-2 text-sm font-medium mb-4">
            <PiggyBank className="w-4 h-4 mr-2" />
            Ahorros e Inversiones
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
            Haz <span className="bg-gradient-to-r from-blue-500 to-green-600 bg-clip-text text-transparent">Crecer</span> tu Dinero
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Descubre nuestras opciones de ahorro e inversión diseñadas para hacer crecer tu patrimonio 
            de forma segura y con los mejores rendimientos del mercado.
          </p>
          <ButtonIcon
            size="lg"
            leftIcon={<Calculator className="w-5 h-5" />}
            rightIcon={<ArrowRight className="w-5 h-5" />}
            className="bg-gradient-to-r from-blue-500 to-green-600"
          >
            Calcular Rendimientos
          </ButtonIcon>
        </motion.div>

        {/* Tipos de Ahorro */}
        <div className="grid gap-8 md:grid-cols-3 mb-16">
          {savingsTypes.map((saving, index) => (
            <motion.div
              key={saving.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative bg-gradient-to-br from-${saving.color}-50 to-white rounded-2xl p-8 border border-${saving.color}-100 hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden`}
            >
              {/* Badge de tasa */}
              <div className={`absolute top-4 right-4 bg-${saving.color}-500 text-white px-3 py-1 rounded-full text-sm font-bold`}>
                {saving.rate}
              </div>

              <div className={`w-16 h-16 bg-${saving.color}-500 rounded-2xl flex items-center justify-center mb-6`}>
                <div className="text-white text-2xl">
                  {saving.icon}
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{saving.title}</h3>
              <p className="text-gray-600 mb-6">{saving.description}</p>
              <ul className="space-y-2 mb-6">
                {saving.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-700">
                    <CheckCircle className={`w-4 h-4 text-${saving.color}-500 mr-2 flex-shrink-0`} />
                    {feature}
                  </li>
                ))}
              </ul>
              <ButtonIcon
                variant="outline"
                className={`border-${saving.color}-500 text-${saving.color}-600 hover:bg-${saving.color}-50 w-full`}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Abrir Cuenta
              </ButtonIcon>
            </motion.div>
          ))}
        </div>

        {/* Tabla de Inversiones a Plazo Fijo */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-gray-50 rounded-2xl p-8 md:p-12 mb-16"
        >
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Inversiones a Plazo Fijo
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-xl shadow-sm">
              <thead className="bg-gradient-to-r from-green-500 to-green-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold">Plazo</th>
                  <th className="px-6 py-4 text-left font-semibold">Tasa Anual</th>
                  <th className="px-6 py-4 text-left font-semibold">Monto Mínimo</th>
                  <th className="px-6 py-4 text-center font-semibold">Acción</th>
                </tr>
              </thead>
              <tbody>
                {investmentOptions.map((option, index) => (
                  <motion.tr
                    key={option.period}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="border-b border-gray-100 hover:bg-green-50 transition-colors"
                  >
                    <td className="px-6 py-4 font-medium text-gray-900">{option.period}</td>
                    <td className="px-6 py-4 text-green-600 font-bold text-lg">{option.rate}</td>
                    <td className="px-6 py-4 text-gray-700">{option.minAmount}</td>
                    <td className="px-6 py-4 text-center">
                      <ButtonIcon
                        size="sm"
                        variant="outline"
                        className="border-green-500 text-green-600 hover:bg-green-50"
                      >
                        Invertir
                      </ButtonIcon>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Beneficios */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid gap-8 md:grid-cols-2 mb-16"
        >
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Beneficios de ahorrar con nosotros
            </h2>
            <div className="space-y-4">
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
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-blue-500 to-green-600 rounded-2xl p-8 text-white text-center"
          >
            <Shield className="w-16 h-16 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-4">100% Seguro</h3>
            <p className="text-lg opacity-90 mb-6">
              Todos tus depósitos están protegidos por el seguro de depósitos hasta $2,500,000 MXN
            </p>
            <div className="text-3xl font-bold">
              Garantía Total
            </div>
          </motion.div>
        </motion.div>

        {/* CTA Final */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center bg-gradient-to-r from-blue-500 to-green-600 rounded-2xl p-12 text-white"
        >
          <h3 className="text-3xl font-bold mb-4">¿Listo para empezar a ahorrar?</h3>
          <p className="text-xl mb-6 opacity-90">
            Abre tu cuenta de ahorros hoy y comienza a hacer crecer tu dinero.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ButtonIcon
              variant="secondary"
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-50"
              leftIcon={<PiggyBank className="w-5 h-5" />}
            >
              Abrir Cuenta de Ahorros
            </ButtonIcon>
            <Link href="/contact">
              <ButtonIcon
                variant="ghost"
                size="lg"
                className="border-2 border-white text-white hover:bg-white hover:text-blue-600"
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

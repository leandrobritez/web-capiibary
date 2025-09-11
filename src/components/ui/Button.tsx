"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

/**
 * Componente Button reutilizable con variantes y tamaños
 */
const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "md", children, ...props }, ref) => {
    const Component = motion.button;

    return (
      <Component
        className={cn(
          // Estilos base
          "inline-flex items-center justify-center rounded-full font-medium transition-all duration-300",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2",
          "disabled:pointer-events-none disabled:opacity-50",
          "relative overflow-hidden",
          // Variantes
          {
            "bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 shadow-lg hover:shadow-xl": variant === "default",
            "bg-green-50 text-green-700 hover:bg-green-100 border border-green-200": variant === "secondary",
            "border-2 border-green-500 text-green-600 hover:bg-green-50 hover:text-green-700": variant === "outline",
            "hover:bg-green-50 text-green-600 hover:text-green-700": variant === "ghost",
          },
          // Tamaños
          {
            "h-9 px-4 text-sm": size === "sm",
            "h-12 px-8 text-base": size === "md",
            "h-14 px-10 text-lg": size === "lg",
          },
          className
        )}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        ref={ref}
        {...props}
      >
        {/* Shimmer effect for default variant */}
        {variant === "default" && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            initial={{ x: "-100%" }}
            whileHover={{ x: "100%" }}
            transition={{ duration: 0.6 }}
          />
        )}
        <div className="relative z-10 flex items-center justify-center gap-2">
          {children}
        </div>
      </Component>
    );
  }
);

Button.displayName = "Button";

export { Button };
export type { ButtonProps };

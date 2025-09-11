"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonIconProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

/**
 * Componente Button con soporte para iconos izquierdo y derecho
 */
const ButtonIcon = forwardRef<HTMLButtonElement, ButtonIconProps>(
  ({ className, variant = "default", size = "md", children, leftIcon, rightIcon, ...props }, ref) => {
    return (
      <motion.button
        className={cn(
          // Estilos base - mejora el centrado
          "inline-flex items-center justify-center rounded-full font-medium transition-all duration-300",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 focus-visible:ring-offset-2",
          "disabled:pointer-events-none disabled:opacity-50",
          "relative overflow-hidden",
          // Mejor espaciado interno
          "gap-2",
          // Variantes
          {
            "bg-yellow-200 text-gray-900 hover:bg-yellow-300 shadow-lg hover:shadow-xl": variant === "default",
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

        
        {/* Content with proper centering */}
        <div className="relative z-10 flex items-center justify-center">
          {leftIcon && (
            <motion.div
              className="flex-shrink-0"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.2 }}
            >
              {leftIcon}
            </motion.div>
          )}
          
          <span className="whitespace-nowrap font-medium">
            {children}
          </span>
          
          {rightIcon && (
            <motion.div
              className="flex-shrink-0"
              whileHover={{ x: 2 }}
              transition={{ duration: 0.2 }}
            >
              {rightIcon}
            </motion.div>
          )}
        </div>
      </motion.button>
    );
  }
);

ButtonIcon.displayName = "ButtonIcon";

export { ButtonIcon };
export type { ButtonIconProps };

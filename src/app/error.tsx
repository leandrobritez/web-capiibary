"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/**
 * Página de error personalizada
 */
export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log error details
    console.error("Error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[60vh] flex-col items-center justify-center text-center space-y-6">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl text-gray-900">
              ¡Oops!
            </h1>
            <h2 className="text-xl font-semibold text-gray-600">
              Algo salió mal
            </h2>
            <p className="text-gray-500 max-w-md">
              Ha ocurrido un error inesperado. Por favor, inténtalo de nuevo.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Button onClick={reset}>
              Intentar de nuevo
            </Button>
            <Button variant="outline" onClick={() => window.location.href = "/"}>
              Volver al inicio
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

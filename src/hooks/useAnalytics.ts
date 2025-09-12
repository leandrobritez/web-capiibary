// Hook para monitorear visitas
import { useEffect } from 'react'

export function useAnalytics() {
  useEffect(() => {
    // Solo en producción y si no es un bot
    if (typeof window !== 'undefined' && window.location.hostname !== 'localhost') {
      const isBot = /bot|crawler|spider|scraper/i.test(navigator.userAgent)
      
      if (!isBot) {
        // Log simple de visita (puedes enviarlo a un servicio gratuito como Plausible)
        console.log('Page visit:', {
          page: window.location.pathname,
          timestamp: new Date().toISOString(),
          userAgent: navigator.userAgent.substring(0, 100) // Limitar tamaño
        })
      }
    }
  }, [])
}

// Opcional: detectar tráfico sospechoso
export function detectSuspiciousTraffic() {
  const visits = JSON.parse(localStorage.getItem('page_visits') || '[]')
  const now = Date.now()
  const recentVisits = visits.filter((v: number) => now - v < 60000) // último minuto
  
  if (recentVisits.length > 50) {
    console.warn('Suspicious traffic detected!')
    // Podrías redirigir a una página de verificación
  }
  
  visits.push(now)
  localStorage.setItem('page_visits', JSON.stringify(visits.slice(-100))) // solo últimas 100
}
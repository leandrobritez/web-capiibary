export default function MaintenancePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-green-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center space-y-8">
        {/* Icon */}
        <div className="mx-auto w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center">
          <svg className="w-12 h-12 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>

        {/* Content */}
        <div className="space-y-4">
          <h1 className="text-3xl font-bold text-gray-900">
            Sitio en Mantenimiento
          </h1>
          <p className="text-gray-600">
            Estamos mejorando nuestros servicios. Estaremos de vuelta pronto.
          </p>
          <p className="text-sm text-gray-500">
            Cooperativa Capiibary - Gracias por su paciencia
          </p>
        </div>

        {/* Back button */}
        <div className="pt-4">
          <p className="text-sm text-gray-400">
            Si necesitas contactarnos: info@cooperativa.com.py
          </p>
        </div>
      </div>
    </div>
  )
}
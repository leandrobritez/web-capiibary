# Cooperativa Capiibary - Sitio Web

Sitio web oficial de la Cooperativa de Crédito y Ahorro Capiibary, desarrollado con Next.js 15 y Tailwind CSS.

## 🚀 Características

- **Next.js 15** con App Router y Turbopack
- **Tailwind CSS v4** para diseño moderno
- **TypeScript** para tipado estático
- **Framer Motion** para animaciones suaves
- **Componentes reutilizables** con arquitectura modular
- **Diseño responsivo** optimizado para todos los dispositivos
- **Integración continua** con Vercel

## 📋 Estructura del Proyecto

```
src/
├── app/                    # App Router de Next.js
│   ├── servicios/         # Páginas de servicios
│   │   ├── ahorros/      # Página de ahorros
│   │   └── creditos/     # Página de créditos
│   ├── globals.css       # Estilos globales
│   ├── layout.tsx        # Layout principal
│   └── page.tsx          # Página de inicio
├── components/           # Componentes reutilizables
│   ├── layout/          # Componentes de layout
│   │   ├── Header.tsx   # Navegación principal
│   │   └── Footer.tsx   # Pie de página
│   └── ui/              # Componentes de UI
│       ├── Button.tsx   # Botón base
│       ├── ButtonIcon.tsx # Botón con iconos
│       ├── FeatureCard.tsx # Tarjetas de características
│       ├── ModernCarousel.tsx # Carrusel de servicios
│       └── ParticleBackground.tsx # Fondo animado
└── lib/
    └── utils.ts         # Utilidades y configuración
```

## 🛠️ Desarrollo Local

### Prerrequisitos
- Node.js 18+ 
- npm, yarn, o pnpm

### Instalación

1. Clona el repositorio:
```bash
git clone https://github.com/leandrobritez/web-capiibary.git
cd web-capiibary
```

2. Instala las dependencias:
```bash
npm install
# o
yarn install
# o
pnpm install
```

3. Ejecuta el servidor de desarrollo:
```bash
npm run dev
# o
yarn dev
# o
pnpm dev
```

4. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 🌟 Funcionalidades Principales

- **Página de Inicio**: Hero section con información de la cooperativa
- **Servicios**: Carrusel interactivo con beneficios para socios
- **Valores Cooperativos**: Grid con principios institucionales
- **Noticias**: Carrusel de noticias y eventos
- **Navegación**: Menú responsive con dropdown de servicios
- **Animaciones**: Transiciones suaves con Framer Motion

## 🚢 Estructura de Ramas

- **`main`**: Rama principal para producción (Vercel)
- **`feature/dev`**: Rama de desarrollo activa

### Flujo de Trabajo

1. Desarrolla en `feature/dev`
2. Realiza commits y push
3. Crea Pull Request hacia `main`
4. Deploy automático en Vercel desde `main`

## 🔧 Scripts Disponibles

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build de producción
npm run start        # Servidor de producción
npm run lint         # Linting con ESLint
npm run type-check   # Verificación de tipos TypeScript
```

## 🎨 Tecnologías Utilizadas

- **Framework**: Next.js 15.5.1
- **Styling**: Tailwind CSS v4
- **Animaciones**: Framer Motion
- **Iconos**: Lucide React
- **Carrusel**: Embla Carousel
- **Tipado**: TypeScript
- **Linting**: ESLint

## 📱 Diseño Responsive

El sitio está optimizado para:
- 📱 **Móviles**: 320px - 768px
- 📱 **Tablets**: 768px - 1024px  
- 💻 **Desktop**: 1024px+

## 🌐 Deploy

El sitio se despliega automáticamente en Vercel:
- **Producción**: [Enlace del sitio]
- **Preview**: Branches automáticos en Vercel

### Variables de Entorno

```bash
# .env.local (opcional)
NEXT_PUBLIC_SITE_URL=https://tu-dominio.com
```

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Agrega nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es privado y pertenece a la Cooperativa de Crédito y Ahorro Capiibary.

## 📞 Contacto

**Cooperativa Capiibary**
- Sitio web: [En desarrollo]
- Email: info@capiibary.coop

---

Desarrollado con ❤️ para la Cooperativa Capiibary

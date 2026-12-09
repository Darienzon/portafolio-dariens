# Portafolio Web — Dariens Reyes

Portafolio profesional desarrollado con **Astro**, **TypeScript** y **Tailwind CSS**. Diseñado para presentar mi perfil híbrido como **Analista Programador (Full-Stack)** y estudiante de **Ingeniería en Ciberseguridad (INACAP Valparaíso)**, integrando experiencia en desarrollo web, DevSecOps, Soporte TI y competencias Capture The Flag (CTF).

## Características principales

- **Internacionalización instantánea (ES/EN):** Cambio dinámico entre español e inglés desde la barra de navegación sin recargar la página.
- **Diseño oscuro y animaciones:** Paleta en tonos azul profundo y morado con efectos de aparición por scroll (`IntersectionObserver`) y fondos atmosféricos.
- **Carrusel dinámico de imágenes:** Carga automática y optimizada de fotografías de perfil desde `src/assets/` mediante `import.meta.glob` y `astro:assets`.
- **Trayectoria CTF y Certificaciones:** Sección dedicada a competencias *Campo de Marte* (ediciones 2025 y 2026), simulaciones *Attack & Defense* en *GlitchRange* y visualización directa de certificados en PDF (PDI y ESET).

## Stack tecnológico

- **Framework:** [Astro](https://astro.build/)
- **Estilos:** [Tailwind CSS](https://tailwindcss.com/)
- **Lenguaje:** TypeScript
- **Iconografía:** [Lucide Astro](https://lucide.dev/)
- **Despliegue:** Vercel

## Estructura del proyecto

```text
├── public/
│   └── certificados/        # Certificados oficiales en formato PDF
├── src/
│   ├── assets/              # Imágenes optimizadas (carrusel de perfil)
│   ├── components/          # Secciones modulares (Navbar, Hero, Experience, Projects, CtfSection, Footer)
│   ├── i18n/                # Diccionario de traducciones ES / EN
│   ├── layouts/             # Layout base, estilos globales y observador de animaciones
│   ├── pages/               # Punto de entrada principal
│   └── styles/              # Configuración de Tailwind CSS
└── package.json
```

## Ejecución en local

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/tu-usuario/portafolio-dariens.git
   cd portafolio-dariens
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   El sitio estará disponible en `http://localhost:4321`.

4. **Compilar para producción:**
   ```bash
   npm run build
   ```

## Contacto

- **LinkedIn:** [Dariens Reyes](https://www.linkedin.com/in/dariens-reyes-963b13334/)
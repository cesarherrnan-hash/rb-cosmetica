// tailwind.config.js

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Nuestra paleta de colores personalizada basada en la Imagen 1
        'rb-black': '#1a1a1a', // Un negro texturizado suave (similar al de la imagen)
        'rb-black-dark': '#121212', // Un negro más oscuro
        'rb-gold': '#d4af37', // Un dorado cálido para acentos
        'rb-gold-light': '#f5e3a8', // Un dorado más claro para hover
        'rb-cream': '#fff8f0', // Un blanco roto/crema para el texto principal
        'rb-cream-dark': '#ede0d4', // Un crema más oscuro para subtextos
      },
      backgroundImage: {
        // Esto añade una sutil textura de cuero al fondo como en la imagen de referencia
        'rb-texture': "url('src/assets/textured-background.png')",
      },
      fontFamily: {
        // Añadiremos fuentes elegantes en la siguiente fase
        'sans': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
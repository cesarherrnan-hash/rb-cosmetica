// src/pages/Home.tsx
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-rb-black-dark bg-rb-texture bg-fixed flex flex-col font-sans">
      <Header />

      {/* CONTENIDO PRINCIPAL (Inspirado en Imagen 1) */}
      <main className="flex-grow container mx-auto px-4 py-12">
        <div className="text-center text-rb-cream">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Experiencia prémium para tu salón y cuidado en casa</h1>
          <p className="text-lg md:text-xl text-rb-cream-dark mb-8">Cosmética y productos profesionales.</p>
          <a
            href="#"
            className="inline-block bg-rb-gold hover:bg-rb-gold-light text-rb-black font-bold py-3 px-8 rounded-md transition-colors duration-200"
          >
            VER CATÁLOGO
          </a>
        </div>
        
        {/* Aquí irían las secciones de productos y la modelo en el futuro */}
      </main>

      <Footer />
    </div>
  );
};

export default Home;
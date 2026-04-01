// src/components/Footer.tsx
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-rb-black border-t border-gray-800 text-rb-cream-dark py-8 mt-12">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm">© 2024 RB Cosmética. Todos los derechos reservados.</p>
        <p className="text-xs mt-2">Envío Gratuito en Pedidos Superiores a $99.99</p>
      </div>
    </footer>
  );
};

export default Footer;
// src/components/Header.tsx
import React from 'react';
import logo from '../assets/rb-logo.png'; // Importar el logo dorado (Imagen 0)

const Header: React.FC = () => {
  const navLinks = [
    'PRODUCTOS DE CUIDADO CAPILAR',
    'HERRAMIENTAS',
    'INSUMOS PARA PELUQUERÍA',
    'INSUMOS PARA BARBERÍA',
    'INSUMOS DE ESTÉTICA',
    'SOBRE NOSOTROS',
    'CONTACTO',
  ];

  return (
    <header className="bg-rb-black-dark text-rb-cream border-b border-gray-800 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex flex-col items-center">
        {/* LOGO (Imagen 0, dorado sobre negro) */}
        <div className="mb-4">
          <img src={logo} alt="RB Cosmética" className="h-16 w-auto" />
        </div>

        {/* NAVEGACIÓN */}
        <nav className="w-full">
          <ul className="flex flex-wrap justify-center space-x-6 text-xs font-semibold uppercase tracking-wider text-center">
            {navLinks.map((link) => (
              <li key={link}>
                <a href="#" className="hover:text-rb-gold transition-colors duration-200">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
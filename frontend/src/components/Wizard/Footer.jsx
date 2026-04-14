import React from 'react';
import logoFooter from '../../assets/Multiziclo-sostenibilidad-a-su-alcance3.png';

const Footer = ({ onOpenLogo }) => {
  return (
    <footer className="w-full py-2 bg-white/40 backdrop-blur-2xl border-t border-slate-200/50 z-10 mt-auto overflow-hidden">
      <div className="flex flex-row items-center justify-between max-w-7xl mx-auto px-4 md:px-16 w-full">
        {/* Left Spacer for flex balance */}
        <div className="hidden md:block flex-1"></div>
        
        {/* Center Text */}
        <div className="text-[9px] md:text-xs text-slate-500 font-light tracking-wide text-center whitespace-nowrap">
          &copy; {new Date().getFullYear()} MultiZiclo Sostenibilidad a su alcance. Derechos Reservados.
        </div>

        {/* Right Logo */}
        <div className="flex-1 flex justify-end pl-4">
          <button 
            onClick={onOpenLogo}
            className="group relative transition-all duration-500 hover:-translate-y-0.5"
            aria-label="Ver logo en grande"
          >
            <img 
              src={logoFooter} 
              alt="MultiZiclo Logo Footer" 
              className="h-5 md:h-7 w-auto opacity-70 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105 cursor-zoom-in drop-shadow-sm" 
            />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

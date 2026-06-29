const Logo = ({ className = '', showText = true, size = 48, vertical = false, darkBackground = false }) => {
  return (
    <div className={`flex ${
      vertical 
        ? 'flex-col items-start space-y-3' 
        : 'items-center space-x-3.5 rtl:space-x-reverse'
    } ${className}`}>
      {/* Monogram Graphic Icon */}
      <div 
        className="relative flex items-center justify-center shrink-0" 
        style={{ width: size, height: size }}
      >
        <svg 
          viewBox="0 0 100 100" 
          className="w-full h-full text-amber-500 dark:text-amber-400"
        >
          {/* Custom Swoop/Crescent Curve underneath */}
          <path 
            d="M 18 68 C 30 88 64 88 84 62 C 60 80 32 80 18 68 Z" 
            fill="currentColor" 
          />
          
          {/* P Letter */}
          <text 
            x="20" 
            y="63" 
            fontFamily="'Playfair Display', Georgia, serif" 
            fontSize="44" 
            fontWeight="bold" 
            className={darkBackground ? "fill-white" : "fill-neutral-950 dark:fill-white"}
          >
            P
          </text>
          
          {/* R Letter */}
          <text 
            x="45" 
            y="63" 
            fontFamily="'Playfair Display', Georgia, serif" 
            fontSize="44" 
            fontWeight="bold" 
            className={darkBackground ? "fill-white" : "fill-neutral-950 dark:fill-white"}
          >
            R
          </text>
        </svg>
      </div>
      
      {/* Logo Text */}
      {showText && (
        <div className={`flex flex-col ${vertical ? 'items-start' : ''}`}>
          <span className={`font-serif text-lg md:text-xl font-bold tracking-tight leading-none ${
            darkBackground ? "text-white" : "text-neutral-900 dark:text-white"
          }`}>
            Dr. Peter Ragaey
          </span>
          <span className="text-[9px] uppercase tracking-[0.2em] font-sans font-bold text-amber-600 dark:text-amber-400 mt-2 leading-none">
            Dentist • Cairo University
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;

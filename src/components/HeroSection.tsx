import React from 'react';
import { ChevronDown, ArrowRight, Building, Target, Award } from 'lucide-react';

interface HeroSectionProps {
  scrollToSection: (section: string) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ scrollToSection }) => {
  const FloatingElement = ({ 
    children, 
    className, 
    delay = 0 
  }: { 
    children: React.ReactNode; 
    className: string; 
    delay?: number; 
  }) => (
    <div 
      className={`absolute ${className} opacity-10`}
      style={{
        animation: `float 8s ease-in-out infinite`,
        animationDelay: `${delay}s`
      }}
    >
      {children}
    </div>
  );

  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-orange-500/5"></div>
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><defs><pattern id='grid' width='20' height='20' patternUnits='userSpaceOnUse'><path d='M 20 0 L 0 0 0 20' fill='none' stroke='white' stroke-width='1'/></pattern></defs><rect width='100' height='100' fill='url(%23grid)'/></svg>")`
          }}
        />
      </div>

      {/* Floating Elements */}
      <FloatingElement className="top-1/4 left-1/4 text-6xl" delay={0}>
        <Building className="w-16 h-16 text-amber-500" />
      </FloatingElement>
      <FloatingElement className="top-1/3 right-1/4 text-5xl" delay={2}>
        <Target className="w-12 h-12 text-orange-500" />
      </FloatingElement>
      <FloatingElement className="bottom-1/3 left-1/6 text-4xl" delay={4}>
        <Award className="w-10 h-10 text-amber-400" />
      </FloatingElement>

      <div className="container mt-12 mx-auto px-6 min-h-screen flex items-center justify-center text-center relative z-10">
        <div className="max-w-6xl animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
            Engineering <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">Excellence</span><br />
            <span className="text-slate-300">Redefined</span>
          </h1>
          <p className="text-xl md:text-2xl mb-12 text-slate-300 max-w-4xl mx-auto leading-relaxed">
            World-class engineering solutions from India's premier IT destination. Delivering exceptional EPC services across oil & gas, petrochemical, and water industries since 2005.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button
              onClick={() => scrollToSection('contact')}
              className="group bg-gradient-to-r from-amber-500 to-orange-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-2xl hover:shadow-amber-500/25 transition-all duration-300 hover:-translate-y-1 flex items-center"
            >
              Start Your Project
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 hover:border-amber-400 transition-all duration-300 backdrop-blur-sm"
            >
              Discover Our Legacy
            </button>
          </div>
          <div className="mt-16 flex justify-center">
            <button
              onClick={() => scrollToSection('about')}
              className="text-amber-400 hover:text-amber-300 transition-colors duration-300 animate-bounce"
            >
              <ChevronDown className="w-8 h-8" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

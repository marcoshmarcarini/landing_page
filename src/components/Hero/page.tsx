import React from 'react';

interface HeroProps{
    data: {
        title: string;
        subtitle: string;
    };
    whatsapp: string;
}

const Hero = ({ data, whatsapp }: HeroProps) => {
  return (
    <section className="relative bg-slate-900 py-20 px-6 lg:py-32 overflow-hidden">
      {/* Detalhe decorativo de fundo (Glow) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent opacity-50"></div>
      
      <div className="container mx-auto max-w-5xl relative z-10 text-center">
        <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-widest text-blue-400 uppercase bg-blue-400/10 rounded-full">
          Atendimento Prioritário e Especializado
        </span>
        
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
          {data.title}
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
          {data.subtitle}
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a 
            href={`https://wa.me/${whatsapp}`}
            className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg transition-all transform hover:scale-105 shadow-lg shadow-blue-600/20 text-lg"
          >
            Falar com Especialista agora
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
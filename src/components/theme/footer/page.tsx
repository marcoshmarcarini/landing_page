import React from 'react';

interface FooterProps{
    info: {
        nome: string;
        oab: string;
        cidade: string;
        whatsapp: string;
    };
}

const Footer = ({ info }: FooterProps) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 py-12 px-6 border-t border-slate-800">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Coluna 1: Logo e OAB */}
          <div>
            <div className="text-white font-bold text-xl mb-4">
              {info.nome.toUpperCase()}
            </div>
            <p className="text-sm">Inscrito na OAB sob o nº {info.oab}.</p>
            <p className="text-sm mt-2">Defesa especializada com ética e transparência.</p>
          </div>

          {/* Coluna 2: Localização/Atendimento */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">Atendimento</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                {info.cidade}
              </li>
              <li className="flex items-center gap-2 text-blue-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Disponível via WhatsApp
              </li>
            </ul>
          </div>

          {/* Coluna 3: CTA Rápida */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">Ação Urgente</h4>
            <a 
              href={`https://wa.me/${info.whatsapp}`}
              className="inline-block px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors border border-slate-700 text-sm font-medium"
            >
              Iniciar Análise de Caso
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-xs opacity-50">
          <p>© {currentYear} {info.nome} - Todos os direitos reservados.</p>
          <p className="mt-1 text-blue-400/50 italic">Desenvolvimento por Alta Performance</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
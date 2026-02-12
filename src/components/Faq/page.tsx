import React from 'react';

interface FaqProps{
    faq: {
        q: string;
        a: string;
    }[];
}

const Faq = ({ faq }: FaqProps) => {
  return (
    <section className="py-20 bg-white px-6">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Dúvidas Frequentes</h2>
          <p className="text-slate-600">Entenda como podemos ajudar no seu caso específico.</p>
        </div>

        <div className="space-y-4">
          {faq.map((item, index) => (
            <details 
              key={index} 
              className="group border border-slate-200 rounded-xl bg-slate-50 open:bg-white open:shadow-md transition-all duration-300"
            >
              <summary className="flex items-center justify-between p-5 cursor-pointer list-none font-bold text-slate-800">
                <span>{item.q}</span>
                <span className="transition-transform duration-300 group-open:rotate-180">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </summary>
              <div className="p-5 pt-0 text-slate-600 leading-relaxed border-t border-slate-100 mt-2">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
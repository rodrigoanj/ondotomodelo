import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'Pacientes Satisfeitos', value: '15.000+' },
    { label: 'Anos de Históra', value: '15' },
    { label: 'Prêmios de Design', value: '08' },
    { label: 'Especialistas', value: '12' },
  ];

  return (
    <section id="sobre" className="py-24 sm:py-32 bg-premium-gray overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative z-10 rounded-[2.5rem] sm:rounded-[3.5rem] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1970&auto=format&fit=crop"
                alt="Equipe Lumina Odontologia"
                className="w-full h-auto grayscale-[0.1]"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-sky-100 rounded-full blur-3xl opacity-60 z-0"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-amber-50 rounded-full blur-3xl opacity-60 z-0"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col text-center lg:text-left order-1 lg:order-2"
          >
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-sky-500 font-bold tracking-[0.2em] text-[10px] sm:text-xs uppercase mb-4 block"
            >
              Nossa Essência
            </motion.span>
            <h2 className="mb-8 leading-tight">
              Excelência clínica com um <span className="text-sky-600 italic font-serif">olhar cuidadoso</span>
            </h2>
            <p className="text-slate-500 text-base sm:text-lg lg:text-xl mb-8 leading-relaxed">
              Na Lumina, acreditamos que um sorriso saudável é a base da autoconfiança. Nossa clínica foi projetada para oferecer uma experiência de bem-estar única e transformadora.
            </p>

            <ul className="space-y-5 mb-10 text-left mx-auto lg:mx-0">
              {[
                'Tecnologia Odontológica 3D de Ponta',
                'Ambiente Tranquilo, Privativo e Acolhedor',
                'Materiais de Qualidade Global Certificada',
              ].map((item) => (
                <li key={item} className="flex items-center gap-4 text-slate-700 font-medium text-sm sm:text-base">
                  <div className="w-6 h-6 bg-sky-50 rounded-full flex items-center justify-center shrink-0">
                    <div className="w-2.5 h-2.5 border-r-2 border-b-2 border-sky-500 rotate-45 mb-0.5"></div>
                  </div>
                  {item}
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-2 gap-8 sm:gap-12 border-t border-slate-100 pt-10">
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col items-center lg:items-start">
                  <span className="text-3xl sm:text-4xl font-light text-slate-900 leading-none">{stat.value}</span>
                  <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mt-2">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

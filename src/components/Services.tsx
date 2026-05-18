import { motion } from 'motion/react';
import { Sparkles, Star, Anchor, Grid2X2, Droplets, ShieldCheck } from 'lucide-react';

const services = [
  {
    title: 'Clareamento Dental',
    description: 'Recupere o brilho natural dos seus dentes com técnicas a laser seguras e eficazes.',
    icon: Sparkles,
  },
  {
    title: 'Facetas de Porcelana',
    description: 'A perfeição em forma de porcelana. Corrija cor e formato com naturalidade absoluta.',
    icon: Star,
  },
  {
    title: 'Implantes Dentários',
    description: 'Restauramos sua confiança com implantes de titânio de última geração e precisão.',
    icon: Anchor,
  },
  {
    title: 'Ortodontia Moderna',
    description: 'Alinhadores invisíveis e aparelhos estéticos para um sorriso alinhado com conforto.',
    icon: Grid2X2,
  },
  {
    title: 'Limpeza Avançada',
    description: 'Prevenção e cuidado profundo para manter sua saúde bucal em dia sempre.',
    icon: Droplets,
  },
  {
    title: 'Clínica Geral',
    description: 'Atendimento completo e humanizado para toda a sua família na melhor clínica.',
    icon: ShieldCheck,
  },
];

export default function Services() {
  return (
    <section id="servicos" className="py-24 sm:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 sm:mb-24"
        >
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sky-500 font-bold tracking-[0.2em] text-[10px] sm:text-xs uppercase mb-4 block"
          >
            Especialidades
          </motion.span>
          <h2 className="mb-6">Tratamentos <span className="italic font-serif">Exclusivos</span></h2>
          <p className="text-slate-500 max-w-xl mx-auto text-base sm:text-lg lg:text-xl leading-relaxed">
            Combinamos tecnologia odontológica de ponta com um olhar clínico artístico para resultados supremos.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white p-8 sm:p-10 rounded-3xl sm:rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-sky-100/50 transition-all duration-500 text-left group"
            >
              <div className={`w-14 h-14 ${i % 2 === 0 ? 'bg-sky-50 text-sky-500' : 'bg-amber-50 text-amber-500'} rounded-2xl flex items-center justify-center mb-8 group-hover:bg-slate-900 group-hover:text-white transition-all duration-500`}>
                <service.icon size={26} />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-4">{service.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

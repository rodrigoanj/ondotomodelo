import { motion } from 'motion/react';

const transformations = [
  {
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1974&auto=format&fit=crop',
    title: 'Transformação Total',
    subtitle: 'Facetas de Porcelana',
  },
  {
    image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=1932&auto=format&fit=crop',
    title: 'Harmonização Dental',
    subtitle: 'Correção de Sorriso Gengival',
  },
  {
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=2070&auto=format&fit=crop',
    title: 'Estética Superior',
    subtitle: 'Alinhadores Invisíveis',
  },
];

export default function Transformations() {
  return (
    <section id="resultados" className="py-24 sm:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="mb-16 sm:mb-24 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl lg:mx-0 mx-auto"
          >
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-sky-500 font-bold tracking-[0.2em] text-[10px] sm:text-xs uppercase mb-4 block"
            >
              Galeria de Resultados
            </motion.span>
            <h2 className="mb-6">O Poder da <span className="italic font-serif">Mudança</span></h2>
            <p className="text-slate-500 text-base sm:text-lg lg:text-xl leading-relaxed">
              Veja alguns dos sorrisos que transformamos através de nossa expertise técnica e olhar artístico.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {transformations.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] sm:rounded-[3rem] mb-6 shadow-2xl shadow-slate-200">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-black/20 to-transparent flex flex-col justify-end p-8 sm:p-10">
                  <h4 className="text-white font-display text-2xl sm:text-3xl mb-2">{item.title}</h4>
                  <p className="text-white/70 text-sm font-medium uppercase tracking-widest">{item.subtitle}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

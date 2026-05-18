import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Ana Carolina Santos',
    role: 'Empresária',
    content: 'A experiência na Lumina foi transformadora. Minhas facetas de porcelana ficaram impecáveis e super naturais. Recomendo a todos!',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop',
    rating: 5,
  },
  {
    name: 'Roberto Miller',
    role: 'Arquiteto',
    content: 'O nível de tecnologia e cuidado com o paciente é impressionante. Fiz um implante e o processo foi indolor e rápido.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop',
    rating: 5,
  },
  {
    name: 'Juliana Paes',
    role: 'Advogada',
    content: 'Ambiente maravilhoso, atendimento nota mil. Me senti muito segura durante todo o tratamento ortodôntico.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-bold tracking-[0.2em] text-brand-accent uppercase mb-4">Depoimentos</h2>
          <p className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">A Opinião de Quem Confia</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-8 rounded-3xl relative group transition-all duration-500 shadow-xl ${
                i === 1 ? 'bg-sky-600 text-white shadow-sky-200' : 'bg-white text-slate-800 border border-slate-100'
              }`}
            >
              <Quote className={`absolute top-8 right-8 ${i === 1 ? 'text-white/20' : 'text-slate-100'} group-hover:scale-110 transition-transform`} size={40} />
              
              <div className="flex items-center gap-1 mb-6">
                {[...Array(item.rating)].map((_, starI) => (
                  <Star key={starI} size={14} className={i === 1 ? 'fill-white text-white' : 'fill-sky-500 text-sky-500'} />
                ))}
              </div>

              <p className={`mb-8 text-sm italic font-light leading-relaxed ${i === 1 ? 'text-white/90' : 'text-slate-500'}`}>
                "{item.content}"
              </p>

              <div className="flex items-center gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className={`w-10 h-10 rounded-full object-cover border-2 ${i === 1 ? 'border-white/20' : 'border-slate-50'}`}
                  referrerPolicy="no-referrer"
                />
                <div>
                  <p className={`text-sm font-semibold ${i === 1 ? 'text-white' : 'text-slate-900'}`}>{item.name}</p>
                  <p className={`text-[10px] uppercase tracking-widest font-bold ${i === 1 ? 'text-white/60' : 'text-slate-400'}`}>{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

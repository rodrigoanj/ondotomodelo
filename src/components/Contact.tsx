import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contato" className="py-24 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center w-full"
          >
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-sky-500 font-bold tracking-[0.2em] text-[10px] sm:text-xs uppercase mb-4 block"
            >
              Contato
            </motion.span>
            <h2 className="mb-8">Agende sua <span className="italic font-serif">visita</span></h2>
            <p className="text-slate-500 text-base sm:text-lg mb-16 max-w-2xl leading-relaxed">
              Estamos localizados em uma região privilegiada, com estacionamento e acessibilidade total para o seu conforto e segurança.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 sm:gap-16 mb-16 w-full">
              <div className="flex flex-col items-center gap-5">
                <div className="w-14 h-14 bg-sky-50 rounded-2xl flex items-center justify-center shrink-0 text-sky-600">
                  <MapPin size={28} />
                </div>
                <div className="flex flex-col items-center">
                  <p className="font-bold text-slate-900 mb-2 leading-none uppercase text-[10px] tracking-widest font-display">Localização</p>
                  <p className="text-slate-500 text-sm leading-relaxed">Av. Brigadeiro Faria Lima, 4500<br className="hidden sm:block" />Itaim Bibi, São Paulo - SP</p>
                </div>
              </div>

              <div className="flex flex-col items-center gap-5">
                <div className="w-14 h-14 bg-sky-50 rounded-2xl flex items-center justify-center shrink-0 text-sky-600">
                  <Phone size={28} />
                </div>
                <div className="flex flex-col items-center">
                  <p className="font-bold text-slate-900 mb-2 leading-none uppercase text-[10px] tracking-widest font-display">Telefone</p>
                  <p className="text-slate-500 text-sm leading-relaxed">(11) 99999-9999<br />(11) 4004-0000</p>
                </div>
              </div>

              <div className="flex flex-col items-center gap-5">
                <div className="w-14 h-14 bg-sky-50 rounded-2xl flex items-center justify-center shrink-0 text-sky-600">
                  <Mail size={28} />
                </div>
                <div className="flex flex-col items-center">
                  <p className="font-bold text-slate-900 mb-2 leading-none uppercase text-[10px] tracking-widest font-display">Email</p>
                  <p className="text-slate-500 text-sm leading-relaxed">contato@luminaodontologia.com.br</p>
                </div>
              </div>
            </div>

            <div className="flex gap-5 mb-2">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -5, scale: 1.15 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 border border-slate-100 rounded-xl flex items-center justify-center text-slate-400 hover:text-sky-600 hover:bg-sky-50 hover:border-sky-100 transition-all shadow-sm"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Embedded Map */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 sm:mt-24 w-full h-[350px] sm:h-[500px] rounded-[2rem] sm:rounded-[4rem] overflow-hidden grayscale contrast-125 hover:grayscale-0 transition-all duration-700 shadow-2xl"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.7766023537233!2d-46.685361323864506!3d-23.57602306148383!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce5744cb89797d%3A0xe54d6db8a104068c!2sAv.%20Brig.%20Faria%20Lima%2C%204500%20-%20Itaim%20Bibi%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2004538-132!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';
import { ArrowRight, MessageCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[90vh] md:min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      {/* Background with Image and Responsive Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2070&auto=format&fit=crop"
          alt="Clínica Odontológica Moderna"
          className="w-full h-full object-cover grayscale-[0.2] opacity-40 md:opacity-100"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/80 to-white md:bg-gradient-to-r md:from-white md:via-white/80 md:to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10 w-full">
        <div className="max-w-4xl text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 w-20 h-1 bg-gradient-to-r from-sky-400 to-transparent"></div>
            <span className="text-sky-500 font-bold tracking-[0.2em] text-[10px] sm:text-xs uppercase mb-6 block">
              Excelência em Estética
            </span>
            <h1 className="leading-[1.1] mb-8">
              Transforme seu <br className="hidden sm:block"/>
              <span className="italic font-serif text-sky-600">sorriso</span> com a <br className="hidden sm:block"/>
              odontologia moderna.
            </h1>
            <p className="text-slate-500 text-base sm:text-lg md:text-xl md:max-w-sm mb-10 sm:mb-12 leading-relaxed mx-auto md:mx-0">
              Especialistas em facetas de porcelana, clareamento e implantes com tecnologia de ponta no coração do Brasil.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center md:justify-start">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto bg-slate-900 text-white px-10 py-5 rounded-full font-bold flex items-center justify-center gap-2 shadow-2xl shadow-slate-200"
              >
                Agendar Consulta
                <ArrowRight size={20} />
              </motion.button>
              
              <motion.a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto bg-white text-slate-700 border border-slate-200 px-10 py-5 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors shadow-sm"
              >
                <MessageCircle size={20} className="text-emerald-500" />
                WhatsApp
              </motion.a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-16 sm:mt-24 flex flex-wrap items-center justify-center md:justify-start gap-8 sm:gap-12"
          >
            <div className="flex flex-col items-center md:items-start">
              <span className="text-3xl sm:text-4xl font-light text-slate-900">15k+</span>
              <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Pacientes</span>
            </div>
            <div className="hidden sm:block w-px h-12 bg-slate-200"></div>
            <div className="flex flex-col items-center md:items-start">
              <span className="text-3xl sm:text-4xl font-light text-slate-900">12</span>
              <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Especialistas</span>
            </div>
            <div className="hidden sm:block w-px h-12 bg-slate-200"></div>
            <div className="flex flex-col items-center md:items-start">
              <span className="text-3xl sm:text-4xl font-light text-slate-900">100%</span>
              <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Satisfação</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Elegant scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center pt-2 hidden md:flex"
      >
        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
      </motion.div>
    </section>
  );
}

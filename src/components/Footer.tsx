import { Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-100 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-16 mb-20 text-center lg:text-left">
          {/* Brand Column */}
          <div className="col-span-1 flex flex-col items-center lg:items-start">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-full bg-sky-100 flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-sky-400 rotate-45"></div>
              </div>
              <span className="text-xl font-semibold tracking-tight text-slate-900 uppercase">
                Lumina<span className="font-light text-sky-500">Odontologia</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs mx-auto lg:mx-0">
              Excelência em odontologia estética. Tecnologia de ponta e cuidado humanizado no coração de São Paulo.
            </p>
          </div>

          {/* Services Column */}
          <div className="hidden sm:block">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-8 font-display">Serviços</h4>
            <ul className="space-y-4 text-sm text-slate-500 font-medium">
              <li className="hover:text-sky-600 transition-colors cursor-pointer">Facetas & Lentes</li>
              <li className="hover:text-sky-600 transition-colors cursor-pointer">Clareamento Laser</li>
              <li className="hover:text-sky-600 transition-colors cursor-pointer">Implantes 3D</li>
              <li className="hover:text-sky-600 transition-colors cursor-pointer">Ortodontia Ética</li>
            </ul>
          </div>

          {/* Opening Hours Column */}
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-8 font-display">Horários</h4>
            <ul className="space-y-4 text-sm text-slate-500 font-medium">
              <li>Seg - Sex: 08:00 às 20:00</li>
              <li>Sábado: 09:00 às 13:00</li>
              <li>Domingo: Fechado</li>
            </ul>
          </div>

          {/* Socials Column */}
          <div className="flex flex-col items-center lg:items-start">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-8 font-display">Redes Sociais</h4>
            <div className="flex gap-4">
              <a href="#" aria-label="Instagram" className="w-12 h-12 rounded-2xl border border-slate-200 flex items-center justify-center text-slate-400 hover:text-sky-600 hover:bg-sky-50 hover:border-sky-100 transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" aria-label="Facebook" className="w-12 h-12 rounded-2xl border border-slate-200 flex items-center justify-center text-slate-400 hover:text-sky-600 hover:bg-sky-50 hover:border-sky-100 transition-all">
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-12 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6 sm:gap-4">
          <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest text-center md:text-left">
            © {new Date().getFullYear()} LUMINA ODONTOLOGIA ESTÉTICA. CRO-SP 123456
          </p>
          <div className="flex gap-10 text-[10px] text-slate-400 uppercase font-bold tracking-widest">
            <span className="hover:text-slate-900 cursor-pointer transition-colors underline underline-offset-4 decoration-slate-200">Privacidade</span>
            <span className="hover:text-slate-900 cursor-pointer transition-colors underline underline-offset-4 decoration-slate-200">Termos</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Activity, Users, Zap, Shield, ChevronRight, PlayCircle } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white overflow-hidden font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#0F0F0F]/80 backdrop-blur-md border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(220,38,38,0.4)]">
            <span className="text-xl font-black italic">P</span>
          </div>
          <span className="text-xl font-bold tracking-tighter uppercase italic">POWER<span className="text-secondary">FIT</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">
          <a href="#features" className="hover:text-secondary transition-colors underline-offset-8 hover:underline">Protocolos</a>
          <a href="#plans" className="hover:text-secondary transition-colors underline-offset-8 hover:underline">Planos Alpha</a>
          <a href="#about" className="hover:text-secondary transition-colors underline-offset-8 hover:underline">Saber Mais</a>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="px-4 py-2 text-[10px] font-black uppercase tracking-widest hover:text-secondary transition-colors">Acessar</Link>
          <Link to="/register" className="px-6 py-2 bg-primary text-white text-[10px] font-black uppercase rounded border border-white/10 hover:bg-red-700 transition-all shadow-lg shadow-red-600/20">Recrutar</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-24 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 bg-secondary/10 border border-secondary/30 rounded-full mb-10"
        >
          <div className="w-1.5 h-1.5 bg-secondary rounded-full animate-pulse"></div>
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary">Neural Architect V4.0 Online</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="text-6xl md:text-9xl font-black italic tracking-tighter mb-8 leading-[0.85] uppercase"
        >
          ARQUITETURA <br /> 
          DE <span className="text-primary text-glow shadow-primary/50">PERFORMANCE</span>
        </motion.h1>

        <p className="text-sm md:text-base text-white/40 max-w-xl mb-12 uppercase tracking-[0.1em] font-medium leading-relaxed">
          A matriz definitiva para Personals e Alunos. Protocolos baseados em dados, biomecânica e inteligência computacional.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
          <Link to="/register" className="flex items-center justify-center gap-3 px-12 py-5 bg-white text-black font-black uppercase text-xs tracking-tighter rounded-sm hover:bg-secondary hover:text-black transition-all">
            Inicar Transformação <ChevronRight className="w-5 h-5" />
          </Link>
          <button className="flex items-center justify-center gap-3 px-12 py-5 border border-white/10 bg-white/5 text-white font-black uppercase text-xs tracking-tighter rounded-sm hover:bg-white/10 transition-colors">
            Visualizar Matriz <PlayCircle className="w-5 h-5" />
          </button>
        </div>

        {/* Decorative Grid Replacement */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
          <div className="w-full h-full bg-[radial-gradient(circle_at_center,_#dc2626_0%,_transparent_60%)] opacity-10 blur-[120px]" />
        </div>
      </section>

      {/* Stats Section with Borders */}
      <section className="py-24 px-6 border-y border-white/10 bg-[#0F0F0F]">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
          {[
            { label: 'Unidades Ativas', value: '15k+' },
            { label: 'Architects', value: '800+' },
            { label: 'Protocolos/IA', value: '1M+', color: 'text-secondary' },
            { label: 'Kg Bio-Otimizados', value: '120k+', color: 'text-primary' },
          ].map((stat, i) => (
            <div key={i} className="text-center md:text-left border-l border-white/5 pl-6 first:border-0">
              <div className={cn("text-5xl font-black italic mb-2 uppercase tracking-tighter", stat.color || "text-white")}>{stat.value}</div>
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features with Geometric Cards */}
      <section id="features" className="py-40 px-6 max-w-7xl mx-auto">
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
             <h2 className="text-5xl font-black italic uppercase mb-6 tracking-tighter">ESTRUTURA ALPHA</h2>
             <p className="text-white/30 uppercase tracking-widest font-bold text-xs">Aplicações táticas de tecnologia para resultados biológicos irreversíveis.</p>
          </div>
          <div className="h-px bg-white/10 flex-1 hidden md:block mb-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
          <FeatureCard 
            icon={<Zap className="w-10 h-10 text-secondary" />}
            title="NEURAL TRAINING"
            description="Algoritmos que aprendem com cada repetição, ajustando a curva de carga para máxima hipertrofia."
          />
          <FeatureCard 
            icon={<Users className="w-10 h-10 text-primary" />}
            title="SINCRO SISTEM"
            description="Comunicação criptografada entre trainer e aluno para ajustes biomecânicos em tempo real."
          />
          <FeatureCard 
            icon={<Shield className="w-10 h-10 text-white/40" />}
            title="BIO-STORAGE"
            description="Nuvem segura de métricas antropométricas para acompanhamento de longo prazo."
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10 text-center md:text-left">
          <div>
            <div className="flex items-center gap-2 mb-4 justify-center md:justify-start">
              <Activity className="text-primary w-6 h-6" />
              <span className="text-xl font-black tracking-tighter italic uppercase text-white">POWERFIT</span>
            </div>
            <p className="text-white/40 text-sm max-w-xs">
              Transformando corpos e mentes através da tecnologia e personalização extrema.
            </p>
          </div>
          <div className="flex gap-10">
            <div className="flex flex-col gap-2">
              <div className="font-bold uppercase tracking-widest text-xs mb-2">Suporte</div>
              <a href="#" className="text-white/40 hover:text-white text-sm">Central de Ajuda</a>
              <a href="#" className="text-white/40 hover:text-white text-sm">Privacidade</a>
            </div>
            <div className="flex flex-col gap-2">
              <div className="font-bold uppercase tracking-widest text-xs mb-2">Social</div>
              <a href="#" className="text-white/40 hover:text-white text-sm">Instagram</a>
              <a href="#" className="text-white/40 hover:text-white text-sm">TikTok</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="p-8 bg-white/[0.03] border border-white/5 rounded-2xl flex flex-col gap-4"
    >
      <div className="p-3 w-fit bg-black rounded-lg border border-white/10">
        {icon}
      </div>
      <h3 className="text-xl font-black uppercase italic tracking-tight">{title}</h3>
      <p className="text-white/40 text-sm leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}

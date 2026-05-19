import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { auth, db } from '../lib/firebase';
import { collection, query, where, getDocs, addDoc } from 'firebase/firestore';
import { Activity, Users, Plus, Calendar, DollarSign, MessageSquare, LogOut, Search, BrainCircuit } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';

export default function TrainerDashboard() {
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStudents = async () => {
      const q = query(collection(db, "users"), where("role", "==", "student"), where("trainerId", "==", auth.currentUser?.uid));
      const querySnapshot = await getDocs(q);
      const docs = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setStudents(docs);
      setLoading(false);
    };
    fetchStudents();
  }, []);

  const handleLogout = () => {
    auth.signOut();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col md:flex-row">
      {/* LEFT NAVIGATION RAIL */}
      <nav className="w-full md:w-20 border-b md:border-b-0 md:border-r border-white/10 flex flex-row md:flex-col items-center py-4 md:py-8 gap-6 md:gap-10 bg-[#0F0F0F] z-50">
        <div className="w-10 h-10 md:w-12 md:h-12 bg-primary rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(220,38,38,0.5)] ml-4 md:ml-0">
          <span className="text-xl md:text-2xl font-black italic">P</span>
        </div>
        
        <div className="flex flex-row md:flex-col gap-4 md:gap-8 flex-1 md:flex-none justify-center">
          <NavRailItem active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} icon={<Activity size={24} />} />
          <NavRailItem active={activeTab === 'students'} onClick={() => setActiveTab('students')} icon={<Users size={24} />} />
          <NavRailItem active={activeTab === 'workouts'} onClick={() => setActiveTab('workouts')} icon={<Plus size={24} />} />
          <NavRailItem active={activeTab === 'ai'} onClick={() => setActiveTab('ai')} icon={<BrainCircuit size={24} />} />
        </div>

        <div className="mt-auto mb-0 md:mb-4 mr-4 md:mr-0">
          <button onClick={handleLogout} className="p-3 text-white/40 hover:text-primary transition-colors">
            <LogOut size={24} />
          </button>
        </div>
      </nav>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* TOP HEADER */}
        <header className="h-20 border-b border-white/10 px-6 md:px-8 flex items-center justify-between bg-[#0F0F0F]/50 backdrop-blur-md sticky top-0 z-40">
          <div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tighter uppercase italic">DASHBOARD <span className="text-secondary">PERSONAL</span></h1>
            <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Performance de Elite // {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
              <span className="text-xs font-medium uppercase tracking-tight">3 Alunos Treinando Agora</span>
            </div>
            <button className="bg-primary hover:bg-red-700 px-6 py-2 rounded-lg font-bold text-xs uppercase transition-all shadow-lg shadow-red-600/20">+ NOVO TREINO</button>
          </div>
        </header>

        {/* CONTENT GRID */}
        <div className="flex-1 p-6 md:p-8 overflow-y-auto">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-12 gap-8">
              {/* LEFT COLUMN: STATUS & EVOLUTION */}
              <div className="col-span-12 lg:col-span-8 flex flex-col gap-8">
                {/* KPI CARDS */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <StatCardKP label="Faturamento Mensal" value="R$ 12.450" trend="+12% vs mês anterior" color="secondary" />
                  <StatCardKP label="Alunos Ativos" value={students.length} trend="5 Renovações Pendentes" color="primary" />
                  <StatCardKP label="Taxa de Retenção" value="94.2%" trend="Alto Desempenho" color="secondary" isProgress />
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex-1">
                  <div className="flex items-center justify-between mb-6">
                    <h4 className="text-lg font-bold uppercase italic italic">Próximas Consultorias</h4>
                    <span className="text-[10px] text-secondary border border-secondary/30 px-2 py-1 rounded uppercase font-bold">Agenda do Dia</span>
                  </div>
                  <div className="space-y-4">
                    <ConsultationItem name="Ricardo Sanches" focus="Hipertrofia Avançada" time="14:00" color="border-primary" />
                    <ConsultationItem name="Mariana Costa" focus="Emagrecimento" time="15:30" color="border-secondary" />
                    <ConsultationItem name="Felipe Drummond" focus="Recuperação Funcional" time="17:00" color="border-white/20" />
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN: SOCIAL FEED MINI */}
              <div className="col-span-12 lg:col-span-4 flex flex-col gap-8">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                  <h4 className="text-sm font-bold uppercase tracking-widest mb-6 border-b border-white/5 pb-4">Feed da Comunidade</h4>
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-blue-500 rounded-full"></div>
                        <span className="text-[10px] font-bold uppercase">@julia_fit</span>
                      </div>
                      <div className="aspect-video bg-white/5 rounded-xl border border-white/10 flex items-center justify-center text-white/20 text-[10px] font-bold uppercase tracking-widest">
                        Preview_Post.jpg
                      </div>
                    </div>
                    <div className="p-3 bg-secondary/10 border border-secondary/20 rounded-xl">
                      <p className="text-[10px] text-secondary font-bold mb-1 uppercase">DESAFIO DA SEMANA</p>
                      <p className="text-[9px] leading-relaxed text-white/60">Bata 50km de corrida em 7 dias para ganhar a medalha de Platina!</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'students' && (
             <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                  <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 w-4 h-4" />
                    <input className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm focus:border-primary outline-none" placeholder="Buscar aluno..." />
                  </div>
                  <button className="bg-primary px-6 py-2 rounded-lg text-xs font-black uppercase tracking-widest red-glow">Adicionar Aluno</button>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-left text-[10px] font-bold uppercase tracking-widest text-white/40 border-b border-white/5">
                        <th className="pb-4">Aluno</th>
                        <th className="pb-4">Status</th>
                        <th className="pb-4">Último Treino</th>
                        <th className="pb-4 text-right">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {students.map((s, i) => (
                        <tr key={i} className="group hover:bg-white/[0.01] transition-colors">
                          <td className="py-4">
                            <div className="flex items-center gap-3">
                               <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">
                                {s.displayName?.[0]}
                              </div>
                              <span className="text-sm font-bold uppercase tracking-tight">{s.displayName}</span>
                            </div>
                          </td>
                          <td className="py-4">
                            <span className="px-2 py-1 bg-green-500/10 text-green-500 rounded text-[9px] font-bold uppercase border border-green-500/20">Ativo</span>
                          </td>
                          <td className="py-4 text-xs text-white/40 font-mono">Hoje, 09:30</td>
                          <td className="py-4 text-right">
                            <button className="text-[10px] font-bold uppercase text-secondary hover:underline">Gerenciar</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
             </div>
          )}

          {activeTab === 'ai' && <AIWorkoutGenerator />}
        </div>

        {/* BOTTOM UTILITY BAR */}
        <footer className="h-12 border-t border-white/10 px-8 hidden md:flex items-center justify-between bg-[#0A0A0A]">
          <div className="flex items-center gap-4 text-[9px] font-mono text-white/40 uppercase tracking-tighter">
            <span>SYSTEM STATUS: <span className="text-green-500">OPTIMAL</span></span>
            <span className="text-secondary opacity-30">//</span>
            <span>DATABASE: <span className="text-secondary">CONNECTED</span></span>
            <span className="text-secondary opacity-30">//</span>
            <span>AI ENGINE: <span className="text-secondary">STANDBY</span></span>
          </div>
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-2">
               <span className="w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_5px_var(--color-primary)]"></span>
               <span className="text-[9px] font-bold uppercase tracking-widest text-white/40">Secure Session</span>
             </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

function NavRailItem({ active, onClick, icon }: any) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "p-3 rounded-xl transition-all border",
        active 
          ? "bg-white/5 border-secondary/30 text-secondary shadow-[0_0_10px_rgba(34,211,238,0.2)]" 
          : "text-white/40 hover:text-white border-transparent"
      )}
    >
      {icon}
    </button>
  );
}

function StatCardKP({ label, value, trend, color, isProgress }: any) {
  return (
    <div className="bg-white/5 border border-white/10 p-6 rounded-2xl relative overflow-hidden">
      <p className="text-white/40 text-[10px] font-bold uppercase mb-2 tracking-widest">{label}</p>
      <h3 className="text-2xl font-black italic tracking-tight uppercase">{value}</h3>
      <div className={cn("mt-3 text-[10px] font-bold uppercase tracking-tight", color === 'secondary' ? 'text-secondary' : 'text-primary')}>
        {trend}
      </div>
      {isProgress && (
        <div className="mt-3 flex gap-1">
          <div className="h-1 flex-1 bg-secondary rounded-full"></div>
          <div className="h-1 flex-1 bg-secondary rounded-full"></div>
          <div className="h-1 flex-1 bg-secondary rounded-full"></div>
          <div className="h-1 flex-1 bg-white/10 rounded-full"></div>
        </div>
      )}
    </div>
  );
}

function ConsultationItem({ name, focus, time, color }: any) {
  return (
    <div className={cn("flex items-center justify-between p-4 bg-white/5 rounded-xl border-l-4", color)}>
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-white/5 rounded-lg border border-white/10 flex items-center justify-center text-white/20 font-bold uppercase text-[10px]">
          IMG
        </div>
        <div>
          <p className="text-sm font-bold uppercase italic">{name}</p>
          <p className="text-[10px] text-white/40 uppercase font-bold tracking-tight">{focus} • {time}</p>
        </div>
      </div>
      <div className="flex gap-2">
        <button className="p-2 rounded bg-white/10 hover:bg-white/20 text-[9px] font-black uppercase tracking-widest">Ver Treino</button>
        <button className="p-2 rounded bg-secondary/10 text-secondary text-[9px] font-black uppercase tracking-widest border border-secondary/20">Chat</button>
      </div>
    </div>
  );
}

function AIWorkoutGenerator() {
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState<any>(null);

  const generate = async () => {
    setGenerating(true);
    try {
      const res = await fetch('/api/ai/workout-suggest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          goal: 'Hipertrofia',
          experience: 'Intermediário',
          availableDays: 3,
          focusArea: 'Full Body'
        })
      });
      const data = await res.json();
      setResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="bg-white/5 border border-secondary/20 p-8 md:p-12 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
          <BrainCircuit size={180} className="text-secondary" />
        </div>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary/10 border border-secondary/20 rounded-full mb-6">
            <span className="w-1.5 h-1.5 bg-secondary rounded-full animate-pulse"></span>
            <span className="text-[10px] font-black uppercase tracking-widest text-secondary">Neural Architect Active</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black italic uppercase mb-4 tracking-tighter">IA WORKOUT <br/> <span className="text-secondary">ARCHITECT</span></h2>
          <p className="text-white/40 uppercase tracking-widest text-xs font-bold mb-10 max-w-md">Gere protocolos de treinamento de elite otimizados por redes neurais para resultados exponenciais.</p>
          <button 
            onClick={generate}
            disabled={generating}
            className="bg-secondary text-black px-10 py-5 rounded-xl font-black uppercase text-sm flex items-center gap-3 hover:scale-105 transition-transform disabled:opacity-50 shadow-[0_0_20px_rgba(34,211,238,0.3)]"
          >
            {generating ? 'Arquitetando Matriz...' : 'Inicar Geração Alpha'} <BrainCircuit size={20} />
          </button>
        </div>
      </div>

      {result && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#0F0F0F] border border-white/10 rounded-3xl p-8"
        >
          <h3 className="text-2xl font-black italic uppercase mb-2 text-secondary flex items-center gap-3">
             <div className="h-px bg-secondary flex-1"></div>
             {result.title}
             <div className="h-px bg-secondary flex-1"></div>
          </h3>
          <p className="text-white/50 text-xs font-bold uppercase tracking-widest text-center mb-10">{result.summary}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {result.workouts.map((w: any, i: number) => (
              <div key={i} className="p-6 bg-white/[0.03] border border-white/5 rounded-2xl group hover:border-secondary/30 transition-colors">
                <div className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1">{w.day}</div>
                <div className="font-black italic uppercase text-lg mb-6 border-b border-white/5 pb-2">{w.focus}</div>
                <div className="space-y-4">
                  {w.exercises.map((ex: any, j: number) => (
                    <div key={j} className="text-xs border-b border-white/5 pb-3 last:border-0">
                      <div className="font-bold uppercase mb-1 flex items-center gap-2">
                        <span className="w-1 h-3 bg-secondary/50 rounded-full"></span>
                        {ex.name}
                      </div>
                      <div className="text-white/40 flex justify-between uppercase text-[9px] tracking-widest font-mono font-bold">
                        <span>{ex.sets} x {ex.reps}</span>
                        <span className="text-secondary/50">Rest: {ex.rest}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

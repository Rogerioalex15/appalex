import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { auth, db } from '../lib/firebase';
import { doc, getDoc, collection, query, where, getDocs, limit, orderBy } from 'firebase/firestore';
import { Activity, Dumbbell, Calendar, Apple, Droplets, Timer, MessageSquare, LogOut, ChevronRight, Trophy, Heart, PlayCircle, ExternalLink, Camera, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { cn } from '../lib/utils';

const weightData = [
  { day: 'Seg', weight: 82.5 },
  { day: 'Ter', weight: 82.3 },
  { day: 'Qua', weight: 82.1 },
  { day: 'Qui', weight: 82.4 },
  { day: 'Sex', weight: 81.8 },
  { day: 'Sab', weight: 81.5 },
  { day: 'Dom', weight: 81.7 },
];

export default function StudentDashboard() {
  const [exercises, setExercises] = useState([
    { id: 1, name: "Puxada na Frente", sets: 4, reps: "12-15", rest: "60s", done: true, videoUrl: "https://www.youtube.com/results?search_query=puxada+pulle+frente" },
    { id: 2, name: "Remada Curvada", sets: 4, reps: "10-12", rest: "60s", done: false, videoUrl: "https://www.youtube.com/results?search_query=remada+curvada" },
    { id: 3, name: "Rosca Direta", sets: 3, reps: "Max", rest: "45s", done: false, videoUrl: "https://www.youtube.com/results?search_query=rosca+direta" },
    { id: 4, name: "Rosca Martelo", sets: 3, reps: "12", rest: "45s", done: false, videoUrl: "https://www.youtube.com/results?search_query=rosca+martelo" },
  ]);

  const toggleExercise = (id: number) => {
    setExercises(prev => prev.map(ex => 
      ex.id === id ? { ...ex, done: !ex.done } : ex
    ));
  };

  const [activeTab, setActiveTab] = useState('today');
  const [posts, setPosts] = useState<any[]>([]);
  const [isWorkoutActive, setIsWorkoutActive] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [progressPhotos, setProgressPhotos] = useState([
    { id: 1, date: '12/04/2026', label: 'Início', url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=400' },
    { id: 2, date: '19/05/2026', label: 'Hoje', url: 'https://images.unsplash.com/photo-1541534741688-6078c65b5a33?q=80&w=400' }
  ]);
  const navigate = useNavigate();

  useEffect(() => {
    let interval: any;
    if (isWorkoutActive) {
      interval = setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isWorkoutActive]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    const fetchPosts = async () => {
      const q = query(collection(db, "posts"), orderBy("createdAt", "desc"), limit(10));
      const snapshot = await getDocs(q);
      setPosts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };
    fetchPosts();
  }, []);

  const handleLogout = () => {
    auth.signOut();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] pb-24 md:pb-0">
      <main className="max-w-4xl mx-auto p-4 md:p-10">
        <header className="flex justify-between items-center mb-10 border-b border-white/10 pb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tighter uppercase italic">MEU <span className="text-secondary">PAINEL</span></h1>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#dc2626]">Performance de Elite // Vamos treinar, {auth.currentUser?.displayName.split(' ')[0]}!</p>
          </div>
          <button onClick={handleLogout} className="bg-white/5 border border-white/10 p-3 rounded-xl hover:bg-white/10 transition-colors">
            <LogOut size={18} className="text-white/40" />
          </button>
        </header>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
           <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex items-center gap-6 group hover:border-secondary/30 transition-colors">
              <div className="p-4 bg-secondary/10 rounded-2xl border border-secondary/20 shadow-[0_0_15px_rgba(34,211,238,0.1)]">
                 <Droplets className="text-secondary w-6 h-6" />
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1">Hidratação</div>
                <div className="text-2xl font-black uppercase text-secondary">2.4 / 3L</div>
              </div>
           </div>
           <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex items-center gap-6 group hover:border-primary/30 transition-colors">
              <div className="p-4 bg-primary/10 rounded-2xl border border-primary/20 shadow-[0_0_15px_rgba(220,38,38,0.1)]">
                 <Trophy className="text-primary w-6 h-6" />
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1">Pontuação Academica</div>
                <div className="text-2xl font-black uppercase text-primary">1.250 P</div>
              </div>
           </div>
        </div>

        {/* Tab Selector */}
        <div className="flex bg-[#0F0F0F] border border-white/10 rounded-2xl p-1.5 mb-10 shadow-inner">
          <TabBtn active={activeTab === 'today'} onClick={() => setActiveTab('today')} label="Treino do Dia" />
          <TabBtn active={activeTab === 'progress'} onClick={() => setActiveTab('progress')} label="Evolução Alpha" />
          <TabBtn active={activeTab === 'feed'} onClick={() => setActiveTab('feed')} label="Comunidade" />
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'today' && (
            <motion.div 
              key="today"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              <div className="bg-white/5 border border-primary/20 p-8 rounded-3xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none group-hover:scale-110 transition-transform">
                  <Dumbbell size={120} className="text-primary" />
                </div>
                <div className="relative z-10">
                  <div className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-2">Protocolo Atual</div>
                  <h3 className="text-3xl font-black italic uppercase mb-1 tracking-tight">Treino B: <span className="text-white/40">Costas & Bíceps</span></h3>
                  <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-8">Prescrito por Coach Mike // Unidade Alpha</p>
                  
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                    <button 
                      onClick={() => setIsWorkoutActive(!isWorkoutActive)}
                      className={cn(
                        "px-10 py-4 rounded-xl font-black uppercase text-sm transition-all flex items-center gap-3",
                        isWorkoutActive ? "bg-white text-black" : "bg-primary text-white shadow-[0_10px_20px_rgba(220,38,38,0.3)]"
                      )}
                    >
                      {isWorkoutActive ? 'Finalizar Treino' : 'Começar Treino'} <Timer size={18} />
                    </button>

                    {isWorkoutActive && (
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-3 px-6 py-4 rounded-xl bg-white/5 border border-white/10"
                      >
                        <div className="w-2 h-2 bg-primary rounded-full animate-pulse shadow-[0_0_8px_var(--color-primary)]"></div>
                        <span className="text-xl font-mono font-black tracking-tighter text-white">{formatTime(elapsedTime)}</span>
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-bold uppercase tracking-widest text-xs text-white/40 px-2 flex items-center gap-2">
                  <div className="w-1 h-3 bg-primary rounded-full"></div> Lista de Execução
                </h4>
                {exercises.map((ex) => (
                  <ExerciseItem 
                    key={ex.id}
                    name={ex.name} 
                    sets={ex.sets} 
                    reps={ex.reps} 
                    rest={ex.rest} 
                    done={ex.done} 
                    videoUrl={ex.videoUrl}
                    onToggle={() => toggleExercise(ex.id)}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'progress' && (
            <motion.div 
              key="progress"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-8"
            >
              <div className="bg-white/5 border border-white/10 p-8 rounded-3xl h-80 relative">
                <h4 className="font-bold uppercase text-[10px] tracking-[0.3em] text-white/40 mb-8 flex justify-between items-center">
                  Métricas de Evolução Termodinâmica
                  <span className="text-secondary text-xs">KG / SEMANA</span>
                </h4>
                <ResponsiveContainer width="100%" height="70%">
                  <LineChart data={weightData}>
                    <XAxis dataKey="day" hide />
                    <YAxis hide domain={['dataMin - 1', 'dataMax + 1']} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f0f0f', border: '1px solid #333', borderRadius: '12px' }}
                      itemStyle={{ color: '#22d3ee', fontWeight: 'bold' }}
                    />
                    <Line type="monotone" dataKey="weight" stroke="#22d3ee" strokeWidth={4} dot={{ fill: '#22d3ee', r: 4 }} activeDot={{ r: 8, stroke: '#0a0a0a', strokeWidth: 2 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                 <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col items-center">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2">Composição Corporal BF%</div>
                    <div className="text-3xl font-black text-white italic">14.2<span className="text-secondary text-lg ml-1">%</span></div>
                 </div>
                 <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col items-center">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2">Massa Magra Estimada</div>
                    <div className="text-3xl font-black text-white italic">72.4<span className="text-primary text-lg ml-1">KG</span></div>
                 </div>
              </div>

              {/* Visual Evolution Section */}
              <div className="space-y-6">
                <div className="flex items-center justify-between px-2">
                  <h4 className="font-bold uppercase tracking-widest text-xs text-white/40 flex items-center gap-2">
                    <div className="w-1 h-3 bg-secondary rounded-full"></div> Evolução Visual
                  </h4>
                  <button className="text-[10px] font-black uppercase tracking-widest text-secondary hover:underline flex items-center gap-2">
                    <Plus size={14} /> Nova Foto
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {progressPhotos.map((photo) => (
                    <div key={photo.id} className="relative group overflow-hidden rounded-3xl border border-white/10 aspect-[3/4] bg-white/5">
                      <img 
                        src={photo.url} 
                        alt={photo.label} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-70 group-hover:opacity-100" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
                      <div className="absolute bottom-4 left-4">
                        <div className="text-[9px] font-black uppercase tracking-[0.2em] text-secondary mb-1">{photo.label}</div>
                        <div className="text-xs font-bold text-white uppercase italic">{photo.date}</div>
                      </div>
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 bg-black/50 backdrop-blur-md rounded-full border border-white/10 text-white/60 hover:text-white">
                          <Camera size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                  
                  {/* Empty State / Add Placeholder */}
                  {progressPhotos.length < 2 && (
                    <div className="border-2 border-dashed border-white/5 rounded-3xl flex flex-col items-center justify-center aspect-[3/4] group hover:border-secondary/20 transition-colors cursor-pointer">
                      <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-white/20 group-hover:text-secondary group-hover:bg-secondary/10 transition-all mb-4">
                        <Plus size={24} />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-white/20 group-hover:text-secondary">Adicionar</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'feed' && (
            <motion.div key="feed" className="space-y-8 max-w-2xl mx-auto">
               <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex gap-4 shadow-xl">
                  <div className="w-12 h-12 rounded-2xl bg-secondary/20 flex-shrink-0 border border-secondary/20 flex items-center justify-center font-black text-secondary uppercase">
                    {auth.currentUser?.displayName?.[0]}
                  </div>
                  <input className="bg-white/5 border border-white/10 rounded-xl px-5 w-full text-sm focus:border-secondary outline-none transition-all placeholder:text-white/20" placeholder="Compartilhe seu progresso..." />
               </div>

               {posts.map((post, i) => (
                 <div key={i} className="bg-[#0F0F0F] border border-white/10 rounded-3xl overflow-hidden group transition-all hover:bg-[#151515]">
                    <div className="p-6 flex items-center justify-between border-b border-white/5">
                       <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary p-[1px]">
                             <div className="w-full h-full rounded-xl bg-[#0F0F0F] flex items-center justify-center font-black text-xs uppercase italic tracking-tighter">
                                {post.authorName?.[0]}
                             </div>
                          </div>
                          <span className="text-sm font-bold uppercase italic tracking-tight">{post.authorName}</span>
                       </div>
                       <span className="text-[9px] text-white/20 uppercase font-black tracking-[0.2em]">{i === 0 ? 'AGORA' : `Há ${i+1}h`}</span>
                    </div>
                    {post.imageUrl && (
                      <div className="aspect-square bg-white/[0.02] border-b border-white/5" />
                    )}
                    <div className="p-6">
                       <p className="text-sm text-white/80 leading-relaxed mb-6 font-medium">{post.content}</p>
                       <div className="flex items-center gap-8">
                          <button className="flex items-center gap-2 text-white/30 hover:text-primary transition-all">
                            <Heart size={20} /> <span className="text-[10px] font-black uppercase">{post.likes || 12}</span>
                          </button>
                          <button className="flex items-center gap-2 text-white/30 hover:text-secondary transition-all">
                            <MessageSquare size={20} /> <span className="text-[10px] font-black uppercase">Comentários</span>
                          </button>
                       </div>
                    </div>
                 </div>
               ))}

               {posts.length === 0 && (
                 <div className="text-center py-20 border-2 border-dashed border-white/5 rounded-3xl">
                   <p className="text-white/20 italic uppercase text-xs font-black tracking-widest">Aguardando sinais vitais da comunidade...</p>
                 </div>
               )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Nav for mobile */}
      <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[90%] glass border border-white/10 rounded-2xl md:hidden py-4 px-6 flex justify-around items-center z-50 shadow-2xl backdrop-blur-2xl">
        <NavIcon icon={<Activity size={24} />} active={activeTab === 'today'} onClick={() => setActiveTab('today')} />
        <NavIcon icon={<Calendar size={24} />} active={activeTab === 'progress'} onClick={() => setActiveTab('progress')} />
        <NavIcon icon={<MessageSquare size={24} />} active={activeTab === 'feed'} onClick={() => setActiveTab('feed')} />
        <NavIcon icon={<Apple size={24} />} active={activeTab === 'diet'} onClick={() => {}} />
      </nav>
    </div>
  );
}

function TabBtn({ active, onClick, label }: any) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex-1 py-3 px-4 rounded-lg text-xs font-black uppercase tracking-widest transition-all",
        active ? "bg-primary text-white red-glow" : "text-white/40 hover:text-white"
      )}
    >
      {label}
    </button>
  );
}

function NavIcon({ icon, active, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "p-2 rounded-xl transition-all",
        active ? "text-primary scale-110" : "text-white/40"
      )}
    >
      {icon}
    </button>
  );
}

function ExerciseItem({ name, sets, reps, rest, done, onToggle, videoUrl }: any) {
  return (
    <div className={cn(
      "p-4 rounded-2xl border transition-all flex items-center justify-between group cursor-pointer",
      done ? "bg-green-500/5 border-green-500/20" : "bg-white/[0.02] border-white/5 hover:border-white/20"
    )} onClick={onToggle}>
      <div className="flex items-center gap-4">
        <div className={cn(
          "w-10 h-10 rounded-full flex items-center justify-center font-black text-sm transition-colors",
          done ? "bg-green-500 text-black shadow-[0_0_10px_rgba(34,197,94,0.4)]" : "bg-black border border-white/10 text-white"
        )}>
          {done ? '✓' : sets}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <div className={cn("text-sm font-bold uppercase transition-all", done ? "text-white/30 line-through" : "text-white")}>{name}</div>
            {videoUrl && (
              <a 
                href={videoUrl} 
                target="_blank" 
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-secondary/60 hover:text-secondary transition-colors"
                title="Ver execução"
              >
                <PlayCircle size={16} />
              </a>
            )}
          </div>
          <div className="flex gap-4 text-[9px] font-bold uppercase tracking-widest text-white/40">
             <span>{reps} Reps</span>
             <span>{rest} Descanso</span>
          </div>
        </div>
      </div>
      <div className={cn(
        "px-4 py-1.5 rounded-lg text-[9px] font-black uppercase transition-all flex items-center gap-2",
        done ? "bg-white/5 text-white/20" : "bg-secondary text-black"
      )}>
        {done ? 'Concluído' : 'Log'}
      </div>
    </div>
  );
}

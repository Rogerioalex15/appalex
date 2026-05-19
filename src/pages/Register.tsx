import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { Activity, User, Dumbbell, ArrowLeft, Mail, Lock, ArrowRight } from 'lucide-react';

export default function Register() {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<'trainer' | 'student' | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!role) return;
    setLoading(true);
    setError('');
    try {
      const { user } = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(user, { displayName });
      
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        email,
        displayName,
        role,
        createdAt: new Date().toISOString(),
      });
      
      navigate(role === 'trainer' ? '/trainer' : '/student');
    } catch (err: any) {
      setError('Erro ao criar conta. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg bg-card border border-white/10 rounded-2xl p-8"
      >
        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-8"
            >
              <div className="text-center">
                <Link to="/" className="inline-flex items-center gap-2 mb-6">
                  <Activity className="text-primary w-8 h-8" />
                  <span className="text-2xl font-black tracking-tighter italic uppercase">POWERFIT</span>
                </Link>
                <h1 className="text-3xl font-black uppercase italic">Qual o seu perfil?</h1>
                <p className="text-white/40 text-sm mt-2 uppercase tracking-widest font-bold">Escolha como quer usar a plataforma</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <RoleCard 
                  active={role === 'trainer'}
                  onClick={() => setRole('trainer')}
                  icon={<User className="w-8 h-8 text-primary" />}
                  title="Personal Trainer"
                  description="Crie treinos, gerencie alunos e monetize seu trabalho."
                />
                <RoleCard 
                  active={role === 'student'}
                  onClick={() => setRole('student')}
                  icon={<Dumbbell className="w-8 h-8 text-secondary" />}
                  title="Aluno Fit"
                  description="Acompanhe seus treinos, evolução e comunidade."
                />
              </div>

              <button 
                onClick={() => role && setStep(2)}
                disabled={!role}
                className="w-full bg-white text-black py-4 rounded-xl font-black uppercase text-sm flex items-center justify-center gap-2 hover:bg-white/90 transition-colors disabled:opacity-50"
              >
                Continuar <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ) : (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <button onClick={() => setStep(1)} className="flex items-center gap-2 text-white/40 hover:text-white mb-6 uppercase text-[10px] font-black tracking-widest">
                <ArrowLeft className="w-3 h-3" /> Voltar
              </button>

              <div className="mb-8">
                <h2 className="text-3xl font-black uppercase italic tracking-tighter">Crie sua conta</h2>
                <p className="text-white/40 text-sm mt-1 uppercase tracking-widest font-bold font-mono">
                  Perfil: <span className={role === 'trainer' ? 'text-primary' : 'text-secondary'}>{role}</span>
                </p>
              </div>

              {error && <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-xs p-4 rounded-lg mb-6 text-center font-bold uppercase">{error}</div>}

              <form onSubmit={handleRegister} className="space-y-4">
                <div className="space-y-2 text-balance">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/60 ml-1">Nome Completo</label>
                  <input 
                    type="text" 
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-4 focus:border-primary outline-none transition-colors"
                    placeholder="Seu nome"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/60 ml-1">E-mail</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:border-primary outline-none transition-colors"
                      placeholder="seu@email.com"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/60 ml-1">Senha</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                    <input 
                      type="password" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:border-primary outline-none transition-colors"
                      placeholder="Mínimo 6 caracteres"
                      required
                      minLength={6}
                    />
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-primary py-4 rounded-xl font-black uppercase text-sm flex items-center justify-center gap-2 hover:bg-red-600 transition-colors red-glow disabled:opacity-50"
                >
                  {loading ? 'Processando...' : 'Finalizar Cadastro'} <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

function RoleCard({ active, onClick, icon, title, description }: any) {
  return (
    <button 
      onClick={onClick}
      className={`p-6 rounded-xl border transition-all text-left group ${
        active 
          ? 'bg-white/5 border-primary ring-1 ring-primary' 
          : 'bg-white/[0.02] border-white/10 hover:border-white/20'
      }`}
    >
      <div className={`p-3 rounded-lg bg-black border mb-4 border-white/10 flex w-fit transition-colors ${active ? 'border-primary' : ''}`}>
        {icon}
      </div>
      <h3 className="font-black italic uppercase tracking-tight mb-2">{title}</h3>
      <p className="text-[10px] text-white/40 leading-relaxed font-bold uppercase tracking-wider">{description}</p>
    </button>
  );
}

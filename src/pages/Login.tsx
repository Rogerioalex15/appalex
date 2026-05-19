import { useState } from 'react';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { signInWithPopup, GoogleAuthProvider, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { Activity, Mail, Lock, Chrome, ArrowRight } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      navigate('/');
    } catch (err: any) {
      setError('Falha ao entrar com Google');
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/');
    } catch (err: any) {
      setError('E-mail ou senha incorretos');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-card border border-white/10 rounded-2xl p-8 overflow-hidden relative"
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <Activity className="text-primary w-8 h-8" />
            <span className="text-2xl font-black tracking-tighter italic uppercase">POWERFIT</span>
          </Link>
          <h1 className="text-3xl font-black uppercase italic tracking-tighter">Bem-vindo de volta</h1>
          <p className="text-white/40 text-sm mt-2 uppercase tracking-widest font-bold">Inicie sua sessão</p>
        </div>

        {error && <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-xs p-4 rounded-lg mb-6 text-center uppercase font-bold">{error}</div>}

        <form onSubmit={handleEmailLogin} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-white/60 ml-1">E-mail</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:border-primary outline-none transition-colors"
                placeholder="exemplo@email.com"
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
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-primary py-4 rounded-xl font-black uppercase text-sm flex items-center justify-center gap-2 hover:bg-red-600 transition-colors red-glow disabled:opacity-50"
          >
            {loading ? 'Entrando...' : 'Entrar na Conta'} <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="my-8 flex items-center gap-4 text-white/20">
          <div className="h-px bg-white/10 flex-1" />
          <span className="text-[10px] font-bold uppercase">Ou continue com</span>
          <div className="h-px bg-white/10 flex-1" />
        </div>

        <button 
          onClick={handleGoogleLogin}
          className="w-full glass py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-3 hover:bg-white/10 transition-colors"
        >
          <Chrome className="w-4 h-4" /> Google
        </button>

        <p className="text-center mt-8 text-xs text-white/40 font-bold uppercase tracking-widest">
          Não tem uma conta? <Link to="/register" className="text-secondary hover:underline ml-1">Cadastre-se</Link>
        </p>

        {/* Decorative mask */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[100px] -z-10 rounded-full" />
      </motion.div>
    </div>
  );
}

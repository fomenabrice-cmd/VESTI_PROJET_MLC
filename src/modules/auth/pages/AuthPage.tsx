import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Mail, Lock, LogIn, UserPlus, AlertCircle, ArrowLeft } from 'lucide-react';
import { api } from '../../../lib/api';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isLogin) {
        const data = await api.login({ email, password });
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.setItem('profile', JSON.stringify(data.profile));
        window.location.href = '/'; // Force reload to update AuthProvider state
      } else {
        await api.register({ email, password });
        setError("Compte créé avec succès. Vous pouvez maintenant vous connecter.");
        setIsLogin(true);
      }
    } catch (err: any) {
      setError(err.message || "Une erreur est survenue.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-[var(--color-bg-card)] p-10 rounded-[2.5rem] border border-[var(--color-border-subtle)] shadow-2xl space-y-8"
      >
        <Link to="/" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-[var(--color-text-muted)] hover:text-[#C5A056] transition-colors mb-4">
          <ArrowLeft size={14} /> Retour à l'Atelier
        </Link>
        
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-serif text-[var(--color-text-main)] italic">
            {isLogin ? 'Connexion' : 'Création de Compte'}
          </h1>
          <p className="text-[10px] uppercase tracking-widest text-[#C5A056] font-black">
            ACCÉDEZ À VOTRE ESPACE PRIVÉ
          </p>
        </div>

        {error && (
          <div className={`p-4 rounded-xl flex items-start gap-3 border ${error.includes('Vérifiez') ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' : 'bg-red-500/10 border-red-500/20 text-red-400'}`}>
            <AlertCircle size={18} className="shrink-0 mt-0.5" />
            <p className="text-[10px] font-bold uppercase tracking-widest leading-loose">{error}</p>
          </div>
        )}

        <form onSubmit={handleAuth} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-black tracking-widest text-[var(--color-text-muted)] ml-2">Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-[#C5A056] transition-colors" size={18} />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="votre@email.com"
                  className="w-full bg-[var(--color-bg-main)] border border-[var(--color-border-strong)] rounded-2xl p-4 pl-12 text-[var(--color-text-main)] focus:ring-1 focus:ring-[#C5A056] focus:border-[#C5A056] outline-none transition-all placeholder:text-gray-800"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase font-black tracking-widest text-[var(--color-text-muted)] ml-2">Mot de Passe</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-[#C5A056] transition-colors" size={18} />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[var(--color-bg-main)] border border-[var(--color-border-strong)] rounded-2xl p-4 pl-12 text-[var(--color-text-main)] focus:ring-1 focus:ring-[#C5A056] focus:border-[#C5A056] outline-none transition-all"
                />
              </div>
            </div>
          </div>

          <button 
            disabled={loading}
            className="w-full bg-[#C5A056] text-black py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:opacity-90 transition-all shadow-xl disabled:opacity-50"
          >
            {loading ? (
              <span className="animate-spin text-lg">◌</span>
            ) : (
              isLogin ? <><LogIn size={18} /> SE CONNECTER</> : <><UserPlus size={18} /> CRÉER LE COMPTE</>
            )}
          </button>
        </form>

        <div className="text-center pt-4">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-widest font-black hover:text-[#C5A056] transition-colors underline decoration-2 underline-offset-8"
          >
            {isLogin ? "PAS ENCORE DE COMPTE ? S'INSCRIRE" : "VOUS AVEZ DÉJÀ UN COMPTE ? SE CONNECTER"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

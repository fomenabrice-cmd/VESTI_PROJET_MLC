import React, { useState, useEffect } from 'react';
import { UserProfile, UserRole } from '../../../shared/types';
import { Search, UserCog, Shield, Star, Edit, Trash2, Mail } from 'lucide-react';
import { useAuth } from '../../../app/providers/AuthProvider';
import { motion } from 'motion/react';
import { api } from '../../../lib/api';

const ROLE_ICONS: Record<UserRole, React.ReactNode> = {
  superadmin: <Star className="text-amber-400" size={16} />,
  admin: <Shield className="text-blue-400" size={16} />,
  editeur: <Edit className="text-green-400" size={16} />,
  client: <Mail className="text-gray-400" size={16} />,
};

export default function AdminUsers() {
  const [profiles, setProfiles] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [updating, setUpdating] = useState<string | null>(null);
  const { profile: currentProfile } = useAuth();

  useEffect(() => {
    fetchProfiles();
  }, []);

  async function fetchProfiles() {
    setLoading(true);
    try {
      const data = await api.getProfiles();
      setProfiles(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function updateRole(userId: string, newRole: UserRole) {
    setUpdating(userId);
    try {
      const updated = await api.updateUserRole(userId, newRole);
      setProfiles(profiles.map(p => p.id === userId ? updated : p));
    } catch (err) {
      console.error(err);
    } finally {
      setUpdating(null);
    }
  }

  const filteredProfiles = profiles.filter(p => 
    p.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-[var(--color-bg-main)] min-h-screen p-8 lg:p-12 space-y-12 text-[var(--color-text-main)]">
      <div className="flex justify-between items-end">
        <div className="space-y-1">
          <h1 className="text-3xl font-serif tracking-tighter italic text-[#C5A056]">Direction de la Maison</h1>
          <p className="text-[10px] uppercase tracking-[0.4em] font-black opacity-40">GOUVERNANCE DES ACCÈS PRIVÉS</p>
        </div>
      </div>

      <div className="flex bg-[var(--color-bg-card)] rounded-2xl shadow-2xl border border-[var(--color-border-subtle)] p-4 overflow-hidden items-center group focus-within:border-[#C5A056]/50 transition-all">
        <div className="pl-4 text-[var(--color-text-muted)] group-focus-within:text-[#C5A056] transition-colors">
          <Search size={22} />
        </div>
        <input 
          placeholder="RECHERCHER UN MEMBRE PAR EMAIL OU RÔLE..."
          className="w-full p-4 text-[10px] uppercase tracking-[0.2em] border-none focus:ring-0 font-black placeholder:text-gray-800 bg-transparent text-[var(--color-text-main)]"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="bg-[var(--color-bg-alt)] rounded-3xl shadow-2xl border border-[var(--color-border-subtle)] overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-[var(--color-bg-card)] border-b border-[var(--color-border-strong)] text-[9px] uppercase tracking-[0.3em] text-[#C5A056] font-extrabold">
            <tr>
              <th className="p-8">Membre</th>
              <th className="p-8">Rôle Actuel</th>
              <th className="p-8">Changer les Droits</th>
              <th className="p-8">Inscription</th>
            </tr>
          </thead>
          <tbody className="text-[11px] uppercase tracking-widest divide-y divide-[var(--color-border-subtle)] font-semibold">
            {loading ? (
              [1, 2, 3].map(i => (
                <tr key={i} className="animate-pulse">
                  <td className="p-8"><div className="h-4 bg-white/5 w-48 rounded" /></td>
                  <td className="p-8"><div className="h-4 bg-white/5 w-24 rounded" /></td>
                  <td className="p-8"><div className="h-4 bg-white/5 w-32 rounded" /></td>
                  <td className="p-8"><div className="h-4 bg-white/5 w-24 rounded" /></td>
                </tr>
              ))
            ) : filteredProfiles.map((p) => (
              <tr key={p.id} className="hover:bg-[var(--color-bg-card)] transition-colors group">
                <td className="p-8">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[var(--color-bg-main)] flex items-center justify-center font-serif text-[#C5A056] border border-[var(--color-border-strong)]">
                      {p.email[0].toUpperCase()}
                    </div>
                    <div className="space-y-1">
                      <p className="text-[var(--color-text-main)] font-black">{p.email}</p>
                      <p className="text-[8px] opacity-40 font-mono tracking-tighter">{p.id}</p>
                    </div>
                  </div>
                </td>
                <td className="p-8">
                   <div className="flex items-center gap-2 px-4 py-2 bg-[var(--color-bg-main)] rounded-full border border-[var(--color-border-strong)] w-fit shadow-sm">
                      {ROLE_ICONS[p.role]}
                      <span className={`text-[9px] font-black tracking-widest ${p.role === 'superadmin' ? 'text-amber-400' : 'text-[var(--color-text-main)]'}`}>
                        {p.role}
                      </span>
                   </div>
                </td>
                <td className="p-8">
                  <div className="flex gap-2">
                    {(['admin', 'editeur', 'client'] as UserRole[]).map(role => (
                      role !== p.role && (
                        <button
                          key={role}
                          disabled={updating === p.id || p.id === currentProfile?.id}
                          onClick={() => updateRole(p.id, role)}
                          className="px-3 py-1.5 bg-[var(--color-bg-main)] hover:bg-[#C5A056] hover:text-black border border-[var(--color-border-strong)] rounded-lg text-[8px] font-black transition-all disabled:opacity-30 uppercase tracking-widest"
                        >
                          {role}
                        </button>
                      )
                    ))}
                    {currentProfile?.role === 'superadmin' && p.role !== 'superadmin' && (
                      <button
                        onClick={() => updateRole(p.id, 'superadmin')}
                        className="px-3 py-1.5 bg-amber-500/10 text-amber-500 border border-amber-500/20 rounded-lg text-[8px] font-black transition-all hover:bg-amber-500 hover:text-black uppercase tracking-widest"
                      >
                        PROMOUVOIR SUPERADMIN
                      </button>
                    )}
                  </div>
                </td>
                <td className="p-8 text-[var(--color-text-muted)] text-[10px]">
                  {new Date(p.created_at).toLocaleDateString('fr-FR')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

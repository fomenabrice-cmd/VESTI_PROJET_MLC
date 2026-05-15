import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../../../app/providers/AuthProvider';
import { Package, User, MapPin, ChevronRight, LogOut } from 'lucide-react';

export default function ProfilePage() {
  const { user, profile, signOut } = useAuth();
  const [orders, setOrders] = useState([]);

  if (!user) return <div className="h-screen flex items-center justify-center">Veuillez vous connecter.</div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 min-h-screen text-[var(--color-text-main)] space-y-16">
      <div className="flex justify-between items-end">
        <div className="space-y-2">
          <h1 className="text-4xl font-serif tracking-tighter italic">Espace Client Personnel</h1>
          <p className="text-[10px] uppercase tracking-widest text-[#C5A056] font-extrabold">BIENVENUE DANS VOTRE ATELIER PRIVÉ</p>
        </div>
        <button 
          onClick={() => signOut()}
          className="flex items-center gap-2 p-4 text-[9px] font-black uppercase tracking-widest text-red-500 hover:bg-red-500/5 rounded-xl transition-all border border-red-500/10"
        >
          <LogOut size={14} /> Déconnexion
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Profile Sidebar */}
        <div className="space-y-8">
           <div className="bg-[var(--color-bg-card)] p-10 rounded-3xl border border-[var(--color-border-subtle)] shadow-2xl space-y-8">
              <div className="w-24 h-24 bg-[#C5A056] rounded-full flex items-center justify-center text-4xl font-serif text-black italic mx-auto">
                {user.email?.[0].toUpperCase()}
              </div>
              <div className="text-center space-y-2">
                <h2 className="text-xl font-serif italic truncate">{user.email}</h2>
                <p className="text-[9px] uppercase tracking-widest text-[#C5A056] font-black">Membre depuis {new Date(user.created_at).toLocaleDateString('fr-FR')}</p>
              </div>
              
              <div className="pt-8 border-t border-[var(--color-border-subtle)] space-y-4">
                 <button className="w-full flex items-center justify-between p-4 hover:bg-[var(--color-bg-alt)] rounded-xl transition-all group">
                    <div className="flex items-center gap-4">
                       <User size={18} className="text-[#C5A056]" />
                       <span className="text-[9px] uppercase font-black tracking-widest">Informations Personnelles</span>
                    </div>
                    <ChevronRight size={14} className="text-gray-700 group-hover:text-white transition-colors" />
                 </button>
                 <button className="w-full flex items-center justify-between p-4 hover:bg-[var(--color-bg-alt)] rounded-xl transition-all group">
                    <div className="flex items-center gap-4">
                       <MapPin size={18} className="text-[#C5A056]" />
                       <span className="text-[9px] uppercase font-black tracking-widest">Adresses de Livraison</span>
                    </div>
                    <ChevronRight size={14} className="text-gray-700 group-hover:text-white transition-colors" />
                 </button>
              </div>
           </div>
        </div>

        {/* Orders Content */}
        <div className="lg:col-span-2 space-y-10">
           <h3 className="text-2xl font-serif italic flex items-center gap-4">
             <Package size={24} className="text-[#C5A056]" /> Mon Historique de Commandes
           </h3>
           
           {orders.length === 0 ? (
             <div className="bg-[var(--color-bg-alt)] p-20 rounded-3xl border border-dashed border-[var(--color-border-strong)] flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 bg-[var(--color-bg-card)] rounded-full flex items-center justify-center text-gray-700">
                  <Package size={32} />
                </div>
                <p className="text-[10px] uppercase tracking-widest font-bold opacity-30">Aucun achat repertorié pour le moment</p>
                <button className="text-[9px] font-black uppercase tracking-widest text-[#C5A056] border-b border-[#C5A056] pb-1 hover:opacity-70 transition-opacity">Explorer la collection</button>
             </div>
           ) : (
             <div className="space-y-6">
                {/* Orders mapping would go here */}
             </div>
           )}
        </div>
      </div>
    </div>
  );
}

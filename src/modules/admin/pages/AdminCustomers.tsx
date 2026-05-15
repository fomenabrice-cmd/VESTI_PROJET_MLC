import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { User, Mail, ShoppingBag, Search, MoreHorizontal } from 'lucide-react';
import { Customer } from '../../../shared/types';
import { api } from '../../../lib/api';

export default function AdminCustomers() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getCustomers().then(data => {
      setCustomers(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="bg-[#0A0A0A] min-h-screen p-8 lg:p-12 space-y-12 text-white">
      <div className="flex justify-between items-end">
        <div className="space-y-1">
          <h1 className="text-3xl font-serif tracking-tighter">Répertoire Clientèle</h1>
          <p className="text-[10px] uppercase tracking-widest text-[#C5A056] font-black">{customers.length} PROFILS PRIVÉ ENREGISTRÉS</p>
        </div>
        <button className="bg-white/5 border border-white/10 text-white px-8 py-4 text-[10px] uppercase font-black tracking-widest hover:bg-white/10 transition-all rounded-xl">
          Exporter la Base de Données
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Customer Cards */}
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {customers.map((c, idx) => (
            <motion.div 
              key={c.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-[#121212] p-10 rounded-3xl border border-white/5 space-y-8 group hover:border-[#C5A056]/40 shadow-2xl transition-all h-full flex flex-col"
            >
              <div className="flex justify-between items-start">
                <div className="w-16 h-16 bg-[#0F0F0F] border border-white/5 rounded-2xl flex items-center justify-center text-gray-700 group-hover:bg-[#C5A056] group-hover:text-black transition-all">
                  <User size={32} strokeWidth={1} />
                </div>
                <button className="text-gray-800 hover:text-white mt-1 transition-colors">
                  <MoreHorizontal size={24} />
                </button>
              </div>
              <div className="space-y-2">
                <h3 className="text-sm font-black uppercase tracking-widest text-white group-hover:text-[#C5A056] transition-colors">{c.name}</h3>
                <p className="text-[10px] text-gray-600 lowercase font-bold tracking-widest">{c.email}</p>
              </div>
              <div className="pt-8 border-t border-white/5 grid grid-cols-2 gap-8 mt-auto">
                 <div className="space-y-1">
                   <p className="text-[8px] uppercase tracking-[0.2em] text-[#C5A056] font-black underline decoration-1 underline-offset-4">FIDÉLITÉ</p>
                   <p className="text-xl font-serif font-bold text-white italic">{c.totalSpent}€</p>
                 </div>
                 <div className="space-y-1">
                   <p className="text-[8px] uppercase tracking-[0.2em] text-gray-600 font-black">HISTORIQUE</p>
                   <p className="text-xl font-serif font-bold text-white">{c.orders} <span className="text-[8px] uppercase">CMD</span></p>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

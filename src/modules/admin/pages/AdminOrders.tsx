import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Search, Filter, Eye, Download, CheckCircle, Clock } from 'lucide-react';
import { Order } from '../../../shared/types';
import { api } from '../../../lib/api';

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getOrders().then(data => {
      setOrders(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="bg-[var(--color-bg-main)] min-h-screen p-8 lg:p-12 space-y-12 text-[var(--color-text-main)]">
      <div className="flex justify-between items-end">
        <div className="space-y-1">
          <h1 className="text-3xl font-serif tracking-tighter italic">Commandes & Logistique</h1>
          <p className="text-[10px] uppercase tracking-widest text-[#C5A056] font-extrabold">{orders.length} EXPÉDITIONS RÉPERTORIÉES</p>
        </div>
        <div className="flex gap-4">
          <button className="bg-[var(--color-bg-card)] border border-[var(--color-border-strong)] text-[var(--color-text-main)] px-8 py-4 text-[10px] uppercase font-bold tracking-widest hover:bg-[var(--color-border-subtle)] transition-all rounded-xl flex items-center gap-3">
            <Download size={16} className="text-[#C5A056]" /> Exporter
          </button>
          <button className="bg-[#C5A056] text-black px-8 py-4 text-[10px] uppercase font-black tracking-widest hover:opacity-90 transition-all rounded-xl shadow-lg">
            Nouvelle Vente
          </button>
        </div>
      </div>

      <div className="bg-[var(--color-bg-alt)] rounded-3xl shadow-2xl border border-[var(--color-border-subtle)] overflow-hidden">
        <div className="p-8 border-b border-[var(--color-border-subtle)] flex justify-between items-center bg-[var(--color-bg-card)]/50">
          <div className="flex gap-4">
            <button className="px-6 py-2.5 bg-[#C5A056] text-black text-[9px] uppercase tracking-[0.2em] font-black rounded-full shadow-lg">Toutes</button>
            <button className="px-6 py-2.5 text-[var(--color-text-muted)] text-[9px] uppercase tracking-[0.2em] font-black hover:text-[var(--color-text-main)] transition-colors">En cours</button>
            <button className="px-6 py-2.5 text-[var(--color-text-muted)] text-[9px] uppercase tracking-[0.2em] font-black hover:text-[var(--color-text-main)] transition-colors">Payées</button>
            <button className="px-6 py-2.5 text-[var(--color-text-muted)] text-[9px] uppercase tracking-[0.2em] font-black hover:text-[var(--color-text-main)] transition-colors">Livrées</button>
          </div>
          <div className="flex items-center gap-3 px-6 py-3 bg-[var(--color-bg-main)] rounded-full border border-[var(--color-border-strong)] text-[var(--color-text-muted)] group focus-within:border-[#C5A056]/50 transition-all">
            <Search size={18} className="group-focus-within:text-[#C5A056] transition-colors" />
            <input placeholder="RÉFÉRENCE UNIQUE..." className="bg-transparent text-[9px] uppercase font-black tracking-widest border-none focus:ring-0 w-48 text-[var(--color-text-main)] placeholder:text-gray-800" />
          </div>
        </div>

        <table className="w-full text-left">
          <thead className="bg-[var(--color-bg-card)] border-b border-[var(--color-border-strong)] text-[9px] uppercase tracking-[0.3em] text-[#C5A056] font-black">
            <tr>
              <th className="p-8">Identifiant</th>
              <th className="p-8">Date d'achat</th>
              <th className="p-8">Client Principal</th>
              <th className="p-8">Canal</th>
              <th className="p-8">Montant</th>
              <th className="p-8">Statut Final</th>
              <th className="p-8 text-right">Détails</th>
            </tr>
          </thead>
          <tbody className="text-[11px] uppercase tracking-widest divide-y divide-[var(--color-border-subtle)] font-semibold">
            {orders.map((o) => (
              <tr key={o.id} className="hover:bg-[var(--color-bg-card)] transition-colors cursor-pointer group">
                <td className="p-8 font-mono text-[#C5A056]">{o.id}</td>
                <td className="p-8 text-[var(--color-text-muted)]">{new Date(o.date).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}</td>
                <td className="p-8 text-[var(--color-text-main)]">{o.customerName}</td>
                <td className="p-8">
                   <div className="flex items-center gap-2 text-[9px] font-black opacity-40 uppercase tracking-widest">
                     {o.paymentMethod === 'online' ? 'Terminal CB' : 'Contre-remboursement'}
                   </div>
                </td>
                <td className="p-8 font-serif text-lg text-[var(--color-text-main)] font-bold">{o.total}€</td>
                <td className="p-8">
                  <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full w-fit border ${
                    o.status === 'Livré' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                  }`}>
                    {o.status === 'Livré' ? <CheckCircle size={10} /> : <Clock size={10} />}
                    <span className="text-[8px] uppercase font-black tracking-[0.2em]">{o.status}</span>
                  </div>
                </td>
                <td className="p-8 text-right">
                  <button className="p-3 bg-[var(--color-bg-alt)] hover:bg-[#C5A056] hover:text-black border border-[var(--color-border-strong)] rounded-xl transition-all text-[var(--color-text-muted)]">
                    <Eye size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

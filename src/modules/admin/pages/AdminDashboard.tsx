import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Users, Package, TrendingUp, ArrowUpRight, ArrowDownRight, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../../../app/providers/AuthProvider';
import { Order, Customer, Product } from '../../../shared/types';
import { api } from '../../../lib/api';

export default function AdminDashboard() {
  const { hasRole, profile } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [ordersData, customersData, productsData] = await Promise.all([
          api.getOrders(),
          api.getCustomers(),
          api.getProducts()
        ]);
        setOrders(ordersData);
        setCustomers(customersData);
        setProducts(productsData);
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const allStats = [
    { id: 'sales', label: 'Ventes Totales', value: `${orders.reduce((acc, o) => acc + o.total, 0)}€`, icon: TrendingUp, trend: '+12%', items: orders.length, color: 'bg-emerald-50 text-emerald-600', roles: ['superadmin'] },
    { id: 'clients', label: 'Clients Actifs', value: customers.length, icon: Users, trend: '+5%', items: 'Nouveaux ce mois', color: 'bg-blue-50 text-blue-600', roles: ['superadmin', 'admin'] },
    { id: 'orders', label: 'Commandes', value: orders.length, icon: ShoppingBag, trend: '+18%', items: 'En attente: 2', color: 'bg-amber-50 text-amber-600', roles: ['superadmin', 'admin'] },
    { id: 'stock', label: 'Stock Faible', value: products.filter(p => p.stock < 10).length, icon: Package, trend: '-2%', items: 'Articles à réapprovisionner', color: 'bg-rose-50 text-rose-600', roles: ['superadmin', 'admin', 'editeur'] },
  ];

  const filteredStats = allStats.filter(stat => stat.roles.includes(profile?.role || 'client'));

  if (loading) return <div className="p-10 font-serif italic text-gray-400">Chargement du tableau de bord...</div>;

  return (
    <div className="bg-[var(--color-bg-main)] min-h-screen p-8 lg:p-12 space-y-12 text-[var(--color-text-main)]">
      <div className="flex justify-between items-end">
        <div className="space-y-1">
          <h1 className="text-3xl font-serif tracking-tighter italic text-[#C5A056]">Tableau de Bord</h1>
          <p className="text-[10px] uppercase tracking-widest opacity-40 font-black">ESPACE {profile?.role || 'PERSONNEL'} • {new Date().toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}</p>
        </div>
        {hasRole(['superadmin', 'admin']) && (
          <button className="bg-[var(--color-bg-card)] border border-[var(--color-border-strong)] text-[var(--color-text-main)] px-8 py-4 text-[10px] uppercase font-bold tracking-widest hover:bg-[var(--color-border-strong)] transition-all rounded-xl shadow-lg">
            Télécharger le Rapport
          </button>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredStats.map((stat, idx) => (
          <motion.div 
            key={stat.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-[var(--color-bg-card)] p-10 rounded-3xl border border-[var(--color-border-subtle)] flex flex-col justify-between h-52 group hover:border-[#C5A056]/30 transition-all shadow-2xl"
          >
            <div className="flex justify-between items-start">
              <div className={`p-4 rounded-2xl bg-[var(--color-bg-alt)] group-hover:bg-[#C5A056]/10 transition-colors`}>
                <stat.icon size={24} className="text-[#C5A056]" />
              </div>
              <span className={`text-[10px] font-bold flex items-center gap-1 ${stat.trend.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                {stat.trend} {stat.trend.startsWith('+') ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
              </span>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] uppercase tracking-widest text-[var(--color-text-muted)] font-bold">{stat.label}</p>
              <h3 className="text-3xl font-serif text-[var(--color-text-main)]">{stat.value}</h3>
              <p className="text-[9px] text-[var(--color-text-muted)] font-medium uppercase tracking-widest">{stat.items}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Recent Orders - Role Protected */}
        {hasRole(['superadmin', 'admin']) ? (
          <div className="lg:col-span-2 space-y-8">
            <div className="flex justify-between items-center px-2">
              <h2 className="text-xl font-serif italic">Commandes Récentes</h2>
              <button className="text-[10px] uppercase font-bold tracking-widest text-[var(--color-text-muted)] hover:text-[#C5A056] transition-colors">Explorer Tout</button>
            </div>
            <div className="bg-[var(--color-bg-alt)] rounded-3xl border border-[var(--color-border-subtle)] overflow-hidden shadow-2xl">
              <table className="w-full text-left">
                <thead className="bg-[var(--color-bg-card)] border-b border-[var(--color-border-strong)] font-sans text-[9px] uppercase tracking-widest text-[#C5A056] font-bold">
                  <tr>
                    <th className="p-8">Réf.</th>
                    <th className="p-8">Client</th>
                    <th className="p-8">Date</th>
                    <th className="p-8 text-right">Total</th>
                    <th className="p-8 text-center">Statut</th>
                  </tr>
                </thead>
                <tbody className="text-[11px] uppercase tracking-widest divide-y divide-[var(--color-border-subtle)] font-semibold">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-[var(--color-bg-card)] transition-colors cursor-pointer group">
                      <td className="p-8 font-mono text-[#C5A056]">{order.id}</td>
                      <td className="p-8 text-[var(--color-text-main)]">{order.customerName}</td>
                      <td className="p-8 text-[var(--color-text-muted)]">{new Date(order.date).toLocaleDateString()}</td>
                      <td className="p-8 font-bold text-right text-[var(--color-text-main)]">{order.total}€</td>
                      <td className="p-8 text-center">
                        <span className={`px-4 py-1 rounded-full text-[8px] uppercase font-bold tracking-[0.2em] inline-block ${
                          order.status === 'Livré' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 
                          order.status === 'En préparation' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-[var(--color-bg-card)] text-[var(--color-text-muted)] border border-[var(--color-border-subtle)]'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="lg:col-span-2 bg-[var(--color-bg-card)] rounded-3xl border border-[var(--color-border-subtle)] p-12 flex flex-col items-center justify-center text-center space-y-6">
            <ShoppingBag size={48} className="text-[var(--color-text-muted)] opacity-20" />
            <p className="text-sm font-serif italic text-[var(--color-text-muted)]">Les données de commandes sont réservées à la logistique.</p>
          </div>
        )}

        {/* Action Center / Quick Tasks */}
        <div className="space-y-12">
          <h2 className="text-xl font-serif px-2 italic">Alertes Système</h2>
          <div className="space-y-6">
            <div className="bg-[var(--color-bg-card)] p-8 rounded-3xl border border-[var(--color-border-subtle)] shadow-xl flex items-start gap-6 group hover:border-red-500/30 transition-all">
               <div className="p-4 bg-red-500/10 text-red-400 rounded-2xl group-hover:bg-red-500/20">
                 <AlertCircle size={24} />
               </div>
               <div className="space-y-2">
                 <p className="text-sm font-bold uppercase tracking-tight text-[var(--color-text-main)] leading-none pt-1">Stock Critique</p>
                 <p className="text-[10px] text-[var(--color-text-muted)] leading-relaxed font-semibold uppercase tracking-widest">3 articles sont bientôt en rupture. Réapprovisionnez avant minuit.</p>
                 <button className="text-[10px] font-bold text-[#C5A056] uppercase tracking-widest underline decoration-2 underline-offset-4">Inventaire Stock</button>
               </div>
            </div>
            
            {hasRole(['superadmin', 'admin']) && (
              <div className="bg-[var(--color-bg-card)] p-8 rounded-3xl border border-[var(--color-border-subtle)] shadow-xl flex items-start gap-6 group hover:border-[#C5A056]/30 transition-all">
                 <div className="p-4 bg-[#C5A056]/10 text-[#C5A056] rounded-2xl group-hover:bg-[#C5A056]/20">
                   <Clock size={24} />
                 </div>
                 <div className="space-y-2">
                   <p className="text-sm font-bold uppercase tracking-tight text-[var(--color-text-main)] leading-none pt-1">Vente Flash active</p>
                   <p className="text-[10px] text-[var(--color-text-muted)] leading-relaxed font-semibold uppercase tracking-widest">Le code BIENVENUE10 a atteint 85% de sa capacité aujourd'hui.</p>
                   <button className="text-[10px] font-bold text-[var(--color-text-main)] uppercase tracking-widest underline decoration-2 underline-offset-4">Gérer Coupons</button>
                 </div>
              </div>
            )}

            {hasRole(['superadmin']) && (
              <div className="bg-[#C5A056]/10 p-10 rounded-3xl border border-[#C5A056]/20 shadow-2xl flex flex-col gap-6">
                 <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#C5A056] font-extrabold">Croissance Mensuelle</h4>
                 <div className="space-y-1">
                   <div className="text-4xl font-serif text-[var(--color-text-main)] italic">+15.4%</div>
                   <p className="text-[10px] text-[var(--color-text-main)]/50 uppercase tracking-widest font-bold">Volume d'achat en hausse</p>
                 </div>
                 <div className="h-1.5 bg-[var(--color-bg-main)]/10 rounded-full overflow-hidden">
                    <div className="bg-[#C5A056] h-full w-[15.4%] shadow-[0_0_10px_#C5A056]"></div>
                 </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

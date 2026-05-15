import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Plus, Search, Edit2, Trash2, MoreVertical, Package, ChevronRight } from 'lucide-react';
import { Product } from '../../../shared/types';
import { api } from '../../../lib/api';

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    api.getProducts().then(data => {
      setProducts(data);
      setLoading(false);
    });
  }, []);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-[var(--color-bg-main)] min-h-screen p-8 lg:p-12 space-y-12 text-[var(--color-text-main)]">
      <div className="flex justify-between items-end">
        <div className="space-y-1">
          <h1 className="text-3xl font-serif tracking-tighter">Gestion des Stocks</h1>
          <p className="text-[10px] uppercase tracking-widest text-[#C5A056] font-bold">{products.length} ARTICLES AU TOTAL</p>
        </div>
        <button className="bg-[#C5A056] text-black px-8 py-4 text-[10px] uppercase font-bold tracking-widest hover:opacity-90 transition-all flex items-center gap-2 rounded-xl shadow-lg">
          <Plus size={16} /> Ajouter une Pièce
        </button>
      </div>

      <div className="flex bg-[var(--color-bg-card)] rounded-2xl shadow-2xl border border-[var(--color-border-subtle)] p-4 overflow-hidden items-center group focus-within:border-[#C5A056]/50 transition-all">
        <div className="pl-4 text-[var(--color-text-muted)] group-focus-within:text-[#C5A056] transition-colors">
          <Search size={22} />
        </div>
        <input 
          placeholder="RECHERCHER PAR NOM, MATÉRIEL OU CATÉGORIE..." 
          className="w-full p-4 text-xs uppercase tracking-[0.2em] border-none focus:ring-0 font-bold placeholder:text-gray-700 bg-transparent text-[var(--color-text-main)]"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="bg-[var(--color-bg-alt)] rounded-3xl shadow-2xl border border-[var(--color-border-subtle)] overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-[var(--color-bg-card)] border-b border-[var(--color-border-strong)] text-[9px] uppercase tracking-[0.3em] text-[#C5A056] font-extrabold">
            <tr>
              <th className="p-8">Produit</th>
              <th className="p-8">Catégorie</th>
              <th className="p-8">Prix</th>
              <th className="p-8 text-center">Stock</th>
              <th className="p-8 text-center">Visibilité</th>
              <th className="p-8 text-right">Édition</th>
            </tr>
          </thead>
          <tbody className="text-[11px] uppercase tracking-widest divide-y divide-[var(--color-border-subtle)] font-semibold">
            {filteredProducts.map((p) => (
              <tr key={p.id} className="hover:bg-[var(--color-bg-card)] transition-colors group">
                <td className="p-8">
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-16 bg-[var(--color-bg-alt)] rounded-xl overflow-hidden border border-[var(--color-border-subtle)] group-hover:border-[#C5A056]/30 transition-all">
                      <img src={p.image} className="w-full h-full object-cover opacity-80 group-hover:opacity-100" />
                    </div>
                    <span className="font-bold text-[var(--color-text-main)] group-hover:text-[#C5A056] transition-colors">{p.name}</span>
                  </div>
                </td>
                <td className="p-8 text-[var(--color-text-muted)]">{p.category}</td>
                <td className="p-8 font-serif text-lg text-[var(--color-text-main)]">{p.price}€</td>
                <td className="p-8 text-center">
                  <div className="flex items-center justify-center gap-3">
                    <span className={p.stock < 10 ? 'text-red-400 font-bold' : 'text-[var(--color-text-main)]'}>{p.stock}</span>
                    <span className="text-[8px] text-[var(--color-text-muted)] uppercase font-black">PCS</span>
                  </div>
                </td>
                <td className="p-8 text-center">
                  {p.stock > 0 ? (
                    <span className="text-green-500 flex items-center justify-center gap-2 font-bold px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                      <span className="text-[8px] uppercase tracking-widest">En Rayon</span>
                    </span>
                  ) : (
                    <span className="text-red-500 flex items-center justify-center gap-2 font-bold px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                      <span className="text-[8px] uppercase tracking-widest">Archive</span>
                    </span>
                  )}
                </td>
                <td className="p-8 text-right">
                  <div className="flex justify-end gap-3">
                    <button className="p-3 bg-[var(--color-border-subtle)] hover:bg-[var(--color-border-strong)] border border-[var(--color-border-strong)] rounded-xl transition-all text-[var(--color-text-muted)] hover:text-[var(--color-text-main)]">
                      <Edit2 size={16} />
                    </button>
                    <button className="p-3 bg-red-500/5 hover:bg-red-500/10 border border-red-500/10 rounded-xl transition-all text-red-500/40 hover:text-red-500">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

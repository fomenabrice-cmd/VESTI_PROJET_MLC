import React from 'react';
import { useCartStore } from '../store/cartStore';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { X, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';

export default function CartPage() {
  const { items, totalPrice, updateQuantity, removeItem } = useCartStore();
  const total = totalPrice();

  if (items.length === 0) {
    return (
      <div className="h-[70vh] flex flex-col items-center justify-center space-y-8 px-6 text-center">
        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center text-gray-200">
           <ShoppingBag size={48} strokeWidth={1} />
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-serif">Votre panier est vide</h1>
          <p className="text-sm font-light text-gray-400">Pourquoi ne pas explorer nos dernières collections ?</p>
        </div>
        <Link 
          to="/" 
          className="bg-black text-white px-10 py-5 text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-black/90 transition-colors"
        >
          Découvrir la Boutique
        </Link>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-6 py-32 min-h-screen bg-[#0A0A0A] text-white"
    >
      <h1 className="text-5xl font-serif mb-16 tracking-tighter italic">Votre Sélection</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-24 items-start">
        {/* Left: Items List */}
        <div className="lg:col-span-2 space-y-16">
          {items.map((item) => (
            <motion.div 
              key={item.id} 
              layout
              className="flex gap-10 group pb-12 border-b border-white/5"
            >
              <div className="w-32 aspect-[3/4] bg-[#0F0F0F] flex-shrink-0 overflow-hidden border border-white/5 rounded-xl">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover opacity-80 transition-transform group-hover:scale-110 group-hover:opacity-100" />
              </div>
              <div className="flex-grow flex flex-col justify-between py-2">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-white">{item.name}</h3>
                    <p className="text-[10px] text-[#C5A056] uppercase tracking-[0.3em] font-bold">{item.category}</p>
                  </div>
                  <button onClick={() => removeItem(item.id, item.variantId)} className="text-gray-700 hover:text-white transition-colors">
                    <X size={20} />
                  </button>
                </div>
                <div className="flex justify-between items-end">
                  <div className="flex items-center border border-white/10 bg-white/5 rounded-lg">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1, item.variantId)}
                      className="p-3 hover:bg-white/10 transition-colors"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="w-10 text-center text-[10px] font-mono font-bold">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1, item.variantId)}
                      className="p-3 hover:bg-white/10 transition-colors"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                  <span className="text-lg font-serif italic text-white">{item.price * item.quantity}€</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Right: Summary */}
        <aside className="bg-[#0F0F0F] p-12 border border-white/5 rounded-3xl space-y-10 lg:sticky lg:top-32 shadow-2xl">
          <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#C5A056]">RÉSUMÉ PRIVÉ</h2>
          
          <div className="space-y-6 pt-10 border-t border-white/5 text-[10px] uppercase font-bold tracking-widest">
            <div className="flex justify-between text-gray-500">
              <span>Articles</span>
              <span className="text-white">{total}€</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Livraison</span>
              <span className="text-white">CONCIERGE (OFFERTE)</span>
            </div>
            <div className="flex justify-between text-2xl font-serif pt-10 border-t border-white/10 text-white leading-none">
              <span>Total</span>
              <span className="gold-text">{total}€</span>
            </div>
          </div>

          <div className="space-y-6">
            <Link 
              to="/checkout" 
              className="w-full bg-[#C5A056] text-black py-6 flex items-center justify-center gap-3 text-[10px] uppercase font-extrabold tracking-[0.3em] hover:bg-[#C5A056]/80 transition-all rounded-xl"
            >
              PROCÉDER AU RÉGLEMENT <ArrowRight size={14} />
            </Link>
            <p className="text-[9px] text-gray-600 uppercase tracking-widest text-center leading-relaxed font-bold">
              PAIEMENT SÉCURISÉ & CERTIFIÉ PROTOCOLE SSL V3.
            </p>
          </div>

          <div className="pt-10 border-t border-white/5 flex gap-4 justify-center grayscale opacity-30">
                <span className="text-[10px] font-bold">VISA</span>
                <span className="text-[10px] font-bold">AMEX</span>
                <span className="text-[10px] font-bold">BITCOIN</span>
          </div>
        </aside>
      </div>
    </motion.div>
  );
}

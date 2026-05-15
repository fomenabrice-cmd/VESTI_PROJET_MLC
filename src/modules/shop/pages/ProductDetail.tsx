import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Product } from '../../../shared/types';
import { useCartStore } from '../../cart/store/cartStore';
import { ChevronLeft, Plus, Minus, Share2, Heart } from 'lucide-react';
import { api } from '../../../lib/api';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCartStore();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        if (id) {
          const data = await api.getProduct(id);
          setProduct(data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div className="h-screen flex items-center justify-center font-serif italic uppercase tracking-widest text-gray-400">Chargement...</div>;
  if (!product) return <div className="h-screen flex items-center justify-center">Produit non trouvé</div>;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-6 py-24 min-h-screen text-white bg-[#0A0A0A]"
    >
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest mb-12 hover:text-[#C5A056] transition-colors"
      >
        <ChevronLeft size={16} /> Retour à la collection
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Gallery */}
        <div className="space-y-4">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="aspect-[4/5] bg-[#0F0F0F] overflow-hidden border border-white/5 rounded-2xl"
          >
            <img src={product.image} alt={product.name} className="w-full h-full object-cover opacity-90" />
          </motion.div>
          <div className="grid grid-cols-4 gap-4">
             <div className="aspect-square bg-white/5 rounded-xl border border-white/5 opacity-40"></div>
             <div className="aspect-square bg-white/5 rounded-xl border border-white/5 opacity-40"></div>
             <div className="aspect-square bg-white/5 rounded-xl border border-white/5 opacity-40"></div>
             <div className="aspect-square bg-white/5 rounded-xl border border-white/5 opacity-40"></div>
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col justify-center space-y-12 max-w-md">
          <div className="space-y-4">
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#C5A056]">{product.category}</span>
            <h1 className="text-5xl font-serif leading-tight tracking-tighter">{product.name}</h1>
            <p className="text-3xl font-serif text-[#C5A056] font-bold italic">{product.price}€</p>
          </div>

          <div className="space-y-6">
            <p className="text-sm font-light text-gray-400 leading-relaxed uppercase tracking-wider text-[11px]">
              {product.description}
            </p>
            <div className="space-y-4 pt-4 border-t border-white/10">
               <div className="flex items-center justify-between text-[10px] uppercase font-bold tracking-widest">
                  <span className="text-gray-500">Disponibilité</span>
                  <span className={product.stock > 0 ? 'text-[#C5A056]' : 'text-red-500'}>
                    {product.stock > 0 ? `Disponible (${product.stock} en pièce)` : 'Épuisé'}
                  </span>
               </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="flex items-center gap-6">
              <div className="flex items-center border border-white/10 bg-white/5 rounded-lg overflow-hidden">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 hover:bg-white/10 transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span className="w-12 text-center text-xs font-mono font-bold">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 hover:bg-white/10 transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>
              <button 
                onClick={() => {
                  addItem(product, quantity);
                  navigate('/cart');
                }}
                disabled={product.stock === 0}
                className="flex-grow bg-[#C5A056] text-black py-4 text-[10px] uppercase font-bold tracking-[0.2em] hover:bg-[#C5A056]/90 disabled:bg-gray-800 disabled:text-gray-600 disabled:cursor-not-allowed transition-all rounded-lg"
              >
                Acquérir cette pièce
              </button>
            </div>
            
            <div className="flex items-center gap-8 pt-4 border-t border-white/5">
              <button className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest hover:text-[#C5A056] transition-colors">
                <Heart size={14} /> Wishlist
              </button>
              <button className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest hover:text-[#C5A056] transition-colors">
                <Share2 size={14} /> Partager
              </button>
            </div>
          </div>

          {/* Details Tabs Mockup */}
          <div className="pt-12 space-y-6">
             <div className="flex gap-8 border-b border-white/5 pb-2">
                <button className="text-[10px] uppercase font-bold tracking-widest border-b border-[#C5A056] pb-2 -mb-[10px] text-white">Détails</button>
                <button className="text-[10px] uppercase font-bold tracking-widest text-gray-600 hover:text-white transition-colors">Héritage</button>
                <button className="text-[10px] uppercase font-bold tracking-widest text-gray-600 hover:text-white transition-colors">Soin</button>
             </div>
             <p className="text-[10px] text-gray-500 uppercase tracking-widest leading-relaxed font-medium">
               Chaque création est numérotée et livrée dans un coffret signature respectueux de l'environnement.
             </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

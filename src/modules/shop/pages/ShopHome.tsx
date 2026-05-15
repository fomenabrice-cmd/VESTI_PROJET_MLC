import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Product } from '../../../shared/types';
import { ChevronRight, ArrowRight, Filter } from 'lucide-react';
import { useCartStore } from '../../cart/store/cartStore';
import { api } from '../../../lib/api';

export default function ShopHome() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState('Tous');
  const [loading, setLoading] = useState(true);
  const { addItem } = useCartStore();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodData, catData] = await Promise.all([
          api.getProducts(),
          api.getCategories()
        ]);
        setProducts(prodData);
        setCategories(['Tous', ...catData]);
      } catch (err) {
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredProducts = activeCategory === 'Tous' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] w-full flex items-center bg-[#1a1a1a] text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-60">
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80" 
            alt="Hero Fashion" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl space-y-8"
          >
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-60">Nouveautés • Printemps 2026</span>
              <h1 className="text-7xl md:text-8xl font-serif leading-[0.9] tracking-tighter">
                L'essentiel <br /> <span className="italic">Sublimé</span>
              </h1>
            </div>
            <p className="text-lg font-light text-white/70 max-w-md leading-relaxed">
              Découvrez notre nouvelle collection conçue pour ceux qui cherchent l'élégance dans la simplicité.
            </p>
            <div className="flex gap-6">
              <Link 
                to="/#collection" 
                className="bg-white text-black px-10 py-5 text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-white/90 transition-colors inline-block"
              >
                Explorer la Collection
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Bar */}
      <section id="collection" className="bg-[var(--color-bg-main)] border-b border-[var(--color-border-subtle)] sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-6 flex items-center overflow-x-auto no-scrollbar gap-8 h-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[10px] uppercase tracking-[0.2em] font-bold whitespace-nowrap transition-all relative py-5 ${
                activeCategory === cat ? 'text-[#C5A056]' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-main)]'
              }`}
            >
              {cat}
              {activeCategory === cat && (
                <motion.div layoutId="catUnderline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C5A056]" />
              )}
            </button>
          ))}
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex justify-between items-end mb-16">
          <div className="space-y-2">
            <h2 className="text-3xl font-serif text-[var(--color-text-main)]">Collection Printemps</h2>
            <p className="text-[10px] uppercase tracking-widest text-[#C5A056] font-bold">{filteredProducts.length} ARTICLES SÉLECTIONNÉS</p>
          </div>
          <button className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold border-b border-[#C5A056] pb-1 text-[#C5A056]">
            <Filter size={14} /> Filtrer
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="space-y-4 animate-pulse">
                <div className="aspect-[3/4] bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)] rounded-2xl"></div>
                <div className="h-4 bg-[var(--color-bg-card)] w-2/3"></div>
                <div className="h-4 bg-[var(--color-bg-card)] w-1/4"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
            {filteredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group cursor-pointer bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)] rounded-2xl overflow-hidden shadow-sm flex flex-col hover:border-[#C5A056]/30 transition-all shadow-xl"
              >
                <Link to={`/product/${product.id}`} className="block">
                  <div className="relative aspect-[3/4] overflow-hidden bg-[var(--color-bg-alt)]">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    {product.stock <= 5 && (
                      <span className="absolute top-4 left-4 bg-[#C5A056] text-black px-3 py-1 text-[8px] uppercase tracking-widest font-bold rounded">
                        ÉDITION LIMITÉE
                      </span>
                    )}
                  </div>
                  <div className="p-6 space-y-4 text-center">
                    <div className="space-y-1">
                      <h3 className="text-sm font-medium uppercase tracking-tight text-[var(--color-text-main)] group-hover:text-[#C5A056] transition-colors">{product.name}</h3>
                      <p className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-widest">{product.category}</p>
                    </div>
                    <span className="text-lg font-serif text-[#C5A056] font-bold block">{product.price}€</span>
                  </div>
                </Link>
                <div className="px-6 pb-6 mt-auto">
                    <button 
                    onClick={() => addItem(product)}
                    className="w-full bg-[var(--color-bg-alt)] hover:bg-[#C5A056] hover:text-black border border-[var(--color-border-strong)] py-3 text-[10px] uppercase tracking-widest font-bold transition-all text-[var(--color-text-main)]"
                    >
                    DÉTAILS & ACHAT
                    </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Features / Philosophy */}
      <section className="bg-[var(--color-bg-alt)] py-32 px-6 border-y border-[var(--color-border-subtle)]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="space-y-6">
            <div className="w-10 h-10 border border-[#C5A056]/20 rounded-full flex items-center justify-center text-[#C5A056]">01</div>
            <h3 className="text-xl font-serif text-[var(--color-text-main)]">Artisanat <span className="italic text-[#C5A056]">Durable</span></h3>
            <p className="text-[10px] text-[var(--color-text-muted)] font-medium leading-relaxed uppercase tracking-widest leading-relaxed">
              Chaque pièce est sélectionnée pour sa qualité de fabrication supérieure et son respect profond de l'environnement.
            </p>
          </div>
          <div className="space-y-6">
            <div className="w-10 h-10 border border-[#C5A056]/20 rounded-full flex items-center justify-center text-[#C5A056]">02</div>
            <h3 className="text-xl font-serif text-[var(--color-text-main)]">Élégance <span className="italic text-[#C5A056]">Intemporelle</span></h3>
            <p className="text-[10px] text-[var(--color-text-muted)] font-medium leading-relaxed uppercase tracking-widest leading-relaxed">
              Nous croyons en une mode qui transcende les saisons et les tendances passagères pour définir votre style propre.
            </p>
          </div>
          <div className="space-y-6">
            <div className="w-10 h-10 border border-[#C5A056]/20 rounded-full flex items-center justify-center text-[#C5A056]">03</div>
            <h3 className="text-xl font-serif text-[var(--color-text-main)]">Service <span className="italic text-[#C5A056]">Privé</span></h3>
            <p className="text-[10px] text-[var(--color-text-muted)] font-medium leading-relaxed uppercase tracking-widest leading-relaxed">
              Une expérience d'achat haut de gamme, du conseil en image à la livraison soignée dans vos appartements.
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter / Promo Section */}
      <section className="bg-[var(--color-bg-main)] py-32 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="space-y-4">
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-[#C5A056]">Cercle Privé</span>
            <h2 className="text-5xl font-serif leading-tight italic text-[var(--color-text-main)]">L'Exclusivité à portée de main</h2>
          </div>
          <p className="text-[var(--color-text-muted)] font-light max-w-lg mx-auto leading-relaxed text-sm">
            Rejoignez notre cercle d'initiés pour recevoir des invitations aux ventes privées et découvrir nos collections en avant-première.
          </p>
          <div className="flex max-w-md mx-auto items-center border-b border-[#C5A056] pb-4 group focus-within:border-[var(--color-text-main)] transition-colors">
            <input 
              type="email" 
              placeholder="VOTRE ADRESSE EMAIL" 
              className="bg-transparent border-none text-xs focus:ring-0 w-full placeholder:text-gray-600 uppercase tracking-widest font-medium text-[var(--color-text-main)]"
            />
            <button className="text-[10px] font-bold hover:text-[#C5A056] transition-colors uppercase tracking-[0.2em] ml-4 text-[var(--color-text-main)]">S'INSCRIRE</button>
          </div>
        </div>
      </section>
    </div>
  );
}

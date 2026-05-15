import React, { useState } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { ShoppingBag, User, Home, Package, Mail, Settings, ShieldCheck, Sun, Moon, Instagram, Facebook, Twitter } from 'lucide-react';
import { useCartStore } from '../../modules/cart/store/cartStore';
import { useTheme } from '../providers/ThemeProvider';
import { useAuth } from '../providers/AuthProvider';

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <button 
      onClick={toggleTheme}
      className="p-2 border border-[var(--color-border-strong)] rounded-xl hover:bg-[var(--color-border-subtle)] transition-all"
      aria-label="Toggle Theme"
    >
      {theme === 'light' ? <Moon size={18} strokeWidth={1.5} /> : <Sun size={18} strokeWidth={1.5} />}
    </button>
  );
}

function UserMenu({ isAdmin }: { isAdmin: boolean }) {
  const { user, profile, signOut, hasRole } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  if (!user) {
    return (
      <Link to="/auth" className="p-2 transition-transform hover:scale-110 text-[var(--color-text-main)] hover:text-[#C5A056] flex items-center gap-2">
        <User size={20} strokeWidth={1.5} />
        <span className="hidden lg:inline text-[9px] font-black uppercase tracking-widest">Compte</span>
      </Link>
    );
  }

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 transition-transform hover:scale-110 text-[var(--color-text-main)] hover:text-[#C5A056] flex items-center gap-2"
      >
        <div className="w-6 h-6 rounded-full bg-[#C5A056] flex items-center justify-center text-black text-[10px] font-black relative">
          {user.email?.[0].toUpperCase()}
          {hasRole(['superadmin', 'admin', 'editeur']) && (
            <div className="absolute -top-1 -right-1 bg-blue-500 rounded-full p-0.5 border border-[var(--color-bg-main)]">
              <ShieldCheck size={8} className="text-white" />
            </div>
          )}
        </div>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-4 w-48 bg-[var(--color-bg-card)] border border-[var(--color-border-strong)] rounded-2xl shadow-2xl p-4 space-y-4 z-50">
          <div className="pb-2 border-b border-[var(--color-border-subtle)]">
            <p className="text-[8px] uppercase tracking-widest text-[var(--color-text-muted)] font-black">Role: {profile?.role || 'Vérification...'}</p>
            <p className="text-[10px] font-bold text-[var(--color-text-main)] truncate">{user.email}</p>
          </div>
          <div className="space-y-1">
            {hasRole(['superadmin', 'admin', 'editeur']) && (
              <Link to="/admin" className="block p-2 text-[9px] font-black uppercase tracking-widest hover:bg-[var(--color-bg-alt)] rounded-lg transition-all" onClick={() => setIsOpen(false)}>Espace Artisan</Link>
            )}
            <Link to="/profile" className="block p-2 text-[9px] font-black uppercase tracking-widest hover:bg-[var(--color-bg-alt)] rounded-lg transition-all" onClick={() => setIsOpen(false)}>Mes Commandes</Link>
            <button 
              onClick={() => {
                signOut();
                setIsOpen(false);
              }}
              className="w-full text-left p-2 text-[9px] font-black uppercase tracking-widest text-red-500 hover:bg-red-500/5 rounded-lg transition-all"
            >
              Déconnexion
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Navbar() {
  const { items, totalItems } = useCartStore();
  const count = totalItems();
  const { hasRole } = useAuth();
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isAdmin ? 'bg-[var(--color-bg-alt)] border-b border-[var(--color-border-strong)] shadow-xl' : 'bg-[var(--color-bg-main)]/80 backdrop-blur-md border-b border-[var(--color-border-subtle)]'}`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="text-2xl font-serif tracking-tighter font-bold text-[#C5A056] transition-opacity hover:opacity-70">
          L'ATELIER CHIC
        </Link>

        {!isAdmin ? (
          <div className="hidden md:flex items-center gap-12 font-sans text-[10px] uppercase tracking-[0.2em] font-medium">
            <Link to="/" className="hover:text-[#C5A056] transition-colors">Collection</Link>
            <Link to="/#about" className="hover:text-[#C5A056] transition-colors">À Propos</Link>
            <Link to="/#contact" className="hover:text-[#C5A056] transition-colors">Contact</Link>
          </div>
        ) : (
          <div className="hidden md:flex items-center gap-8 font-sans text-[10px] uppercase tracking-[0.2em] font-medium text-[var(--color-text-muted)]">
            {hasRole(['superadmin', 'admin', 'editeur']) && (
              <>
                <Link to="/admin" className={`flex items-center gap-2 hover:text-[var(--color-text-main)] transition-colors ${location.pathname === '/admin' ? 'text-[var(--color-text-main)] underline decoration-[#C5A056] underline-offset-4' : ''}`}><Home size={14} /> Dashboard</Link>
                <Link to="/admin/products" className={`flex items-center gap-2 hover:text-[var(--color-text-main)] transition-colors ${location.pathname.includes('/products') ? 'text-[var(--color-text-main)] underline decoration-[#C5A056] underline-offset-4' : ''}`}><Package size={14} /> Produits</Link>
              </>
            )}
            {hasRole(['superadmin', 'admin']) && (
              <>
                <Link to="/admin/orders" className={`flex items-center gap-2 hover:text-[var(--color-text-main)] transition-colors ${location.pathname.includes('/orders') ? 'text-[var(--color-text-main)] underline decoration-[#C5A056] underline-offset-4' : ''}`}><ShoppingBag size={14} /> Commandes</Link>
                <Link to="/admin/customers" className={`flex items-center gap-2 hover:text-[var(--color-text-main)] transition-colors ${location.pathname.includes('/customers') ? 'text-[var(--color-text-main)] underline decoration-[#C5A056] underline-offset-4' : ''}`}><User size={14} /> Clients</Link>
              </>
            )}
            {hasRole(['superadmin', 'admin', 'editeur']) && (
              <Link to="/admin/promotions" className={`flex items-center gap-2 hover:text-[var(--color-text-main)] transition-colors ${location.pathname.includes('/promotions') ? 'text-[var(--color-text-main)] underline decoration-[#C5A056] underline-offset-4' : ''}`}><Mail size={14} /> Marketing</Link>
            )}
            {hasRole(['superadmin']) && (
              <>
                <Link to="/admin/users" className={`flex items-center gap-2 hover:text-[var(--color-text-main)] transition-colors ${location.pathname.includes('/users') ? 'text-[var(--color-text-main)] underline decoration-[#C5A056] underline-offset-4' : ''}`}><ShieldCheck size={14} /> Gouvernance</Link>
                <Link to="/admin/settings" className={`flex items-center gap-2 hover:text-[var(--color-text-main)] transition-colors ${location.pathname.includes('/settings') ? 'text-[var(--color-text-main)] underline decoration-[#C5A056] underline-offset-4' : ''}`}><Settings size={14} /> Config</Link>
              </>
            )}
          </div>
        )}

        <div className="flex items-center gap-6">
          <ThemeToggle />
          {!isAdmin && (
            <Link to="/cart" className="relative group p-2 text-[var(--color-text-main)] hover:text-[#C5A056] transition-colors">
              <ShoppingBag size={20} strokeWidth={1.5} />
              {items.length > 0 && (
                <span className="absolute top-1 right-1 bg-[#C5A056] text-black text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {count}
                </span>
              )}
            </Link>
          )}

          <UserMenu isAdmin={isAdmin} />
        </div>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="bg-[var(--color-bg-alt)] text-[var(--color-text-muted)] py-24 px-6 mt-24 border-t border-[var(--color-border-strong)]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="space-y-8">
          <h2 className="text-xl font-serif text-[#C5A056] tracking-tighter font-bold uppercase">L'ATELIER CHIC</h2>
          <p className="text-xs font-light leading-relaxed max-w-[240px]">
            L'esthétique de l'essentiel. Une curation de pièces intemporelles conçues pour durer au cœur de votre garde-robe.
          </p>
          <div className="flex gap-6">
            <Instagram size={18} className="cursor-pointer hover:text-[#C5A056] transition-colors" />
            <Facebook size={18} className="cursor-pointer hover:text-[#C5A056] transition-colors" />
            <Twitter size={18} className="cursor-pointer hover:text-[#C5A056] transition-colors" />
          </div>
        </div>
        
        <div className="space-y-8">
          <h3 className="text-[10px] uppercase tracking-widest text-[#C5A056] font-bold opacity-60">Boutique</h3>
          <ul className="text-[10px] space-y-5 font-medium uppercase tracking-widest">
            <li><Link to="/" className="hover:text-white transition-colors">Collection</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">Nouveautés</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">Accessoires</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">L'Atelier</Link></li>
          </ul>
        </div>

        <div className="space-y-8">
          <h3 className="text-[10px] uppercase tracking-widest text-[#C5A056] font-bold opacity-60">Support</h3>
          <ul className="text-[10px] space-y-5 font-medium uppercase tracking-widest">
            <li><Link to="/" className="hover:text-white transition-colors">Expédition & Retours</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">Guide des Tailles</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">Contact</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">FAQ</Link></li>
          </ul>
        </div>

        <div className="space-y-8">
          <h3 className="text-[10px] uppercase tracking-widest text-[#C5A056] font-bold opacity-60">Newsletter</h3>
          <p className="text-[10px] font-medium uppercase tracking-[0.1em] text-white/30 text-left">Inscrivez-vous pour des invitations exclusives.</p>
          <div className="flex border-b border-white/10 pb-3 group focus-within:border-[#C5A056]/50 transition-colors">
            <input 
              type="email" 
              placeholder="VOTRE ADRESSE EMAIL" 
              className="bg-transparent border-none text-[10px] focus:ring-0 w-full placeholder:text-white/20 text-white uppercase tracking-widest font-medium"
            />
            <button className="text-[10px] font-bold hover:text-[#C5A056] transition-colors uppercase tracking-widest ml-4">REJOINDRE</button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-24 flex flex-col md:flex-row gap-8 justify-between items-center text-[9px] uppercase tracking-[0.2em] font-bold opacity-30">
        <p>© 2026 L'ATELIER CHIC STUDIO. TOUS DROITS RÉSERVÉS.</p>
        <div className="flex gap-12">
          <Link to="/" className="hover:text-white transition-colors">Légal</Link>
          <Link to="/" className="hover:text-white transition-colors">Cookies</Link>
          <Link to="/" className="hover:text-white transition-colors">CGV</Link>
        </div>
      </div>
    </footer>
  );
}

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col selection:bg-[#C5A056] selection:text-black overflow-x-hidden transition-colors duration-300 bg-[var(--color-bg-main)]">
      <Navbar />
      <main className="flex-grow pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

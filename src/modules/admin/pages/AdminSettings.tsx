import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Settings, Save, Palette, Bell, Globe, Shield, CreditCard } from 'lucide-react';
import { StoreSettings } from '../../../shared/types';
import { api } from '../../../lib/api';

export default function AdminSettings() {
  const [settings, setSettings] = useState<StoreSettings>({
    storeName: '',
    primaryColor: '#1a1a1a',
    accentColor: '#f5f2ed',
    fontFamily: 'Cormorant Garamond',
  });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    // In a real app we'd have api.getSettings()
    // For now, let's keep it or map it to something if needed
    // Assuming backend might have an endpoint for this later.
    // fetch('/api/settings').then(res => res.json()).then(data => setSettings(data));
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      // await api.updateSettings(settings);
      alert('Paramètres mis à jour !');
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="bg-[var(--color-bg-main)] min-h-screen p-8 lg:p-12 space-y-12 text-[var(--color-text-main)]">
      <div className="flex justify-between items-end">
        <div className="space-y-1">
          <h1 className="text-3xl font-serif tracking-tighter">Configurations de l'Atelier</h1>
          <p className="text-[10px] uppercase tracking-widest text-[#C5A056] font-black">PERSONNALISATION ET SÉCURITÉ DU SYSTÈME</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="bg-[#C5A056] text-black px-10 py-4 text-[10px] uppercase font-black tracking-widest hover:opacity-90 transition-all flex items-center gap-3 rounded-xl shadow-2xl disabled:opacity-50"
        >
          {isSaving ? <span className="animate-spin text-lg">◌</span> : <Save size={18} />} SAUVEGARDER LES MODIFICATIONS
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Left Column: General & Appearance */}
        <div className="lg:col-span-2 space-y-16">
          {/* General */}
          <section className="bg-[var(--color-bg-card)] p-12 rounded-[2.5rem] border border-[var(--color-border-subtle)] shadow-2xl space-y-10">
            <div className="flex items-center gap-4 border-b border-[var(--color-border-strong)] pb-8">
               <Globe size={24} className="text-[#C5A056]" strokeWidth={1} />
               <h2 className="text-sm font-black uppercase tracking-[0.3em] text-[var(--color-text-main)]">Identité de la Maison</h2>
            </div>
            <div className="space-y-10">
               <div className="space-y-4">
                  <label className="text-[10px] uppercase font-black tracking-widest text-[#C5A056]">Dénomination Commerciale</label>
                  <input 
                    value={settings.storeName} 
                    onChange={e => setSettings({...settings, storeName: e.target.value})}
                    className="w-full bg-[var(--color-bg-main)] border border-[var(--color-border-strong)] rounded-2xl p-6 text-lg font-serif italic text-[var(--color-text-main)] focus:ring-1 focus:ring-[#C5A056] focus:border-[#C5A056] outline-none transition-all placeholder:text-gray-800" 
                  />
               </div>
            </div>
          </section>

          {/* Appearance */}
          <section className="bg-[var(--color-bg-card)] p-12 rounded-[2.5rem] border border-[var(--color-border-subtle)] shadow-2xl space-y-10">
            <div className="flex items-center gap-4 border-b border-[var(--color-border-strong)] pb-8">
               <Palette size={24} className="text-[#C5A056]" strokeWidth={1} />
               <h2 className="text-sm font-black uppercase tracking-[0.3em] text-[var(--color-text-main)]">Direction Artistique</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
               <div className="space-y-4">
                  <label className="text-[10px] uppercase font-black tracking-widest text-[#C5A056]">Teinte Signature</label>
                  <div className="flex items-center gap-6">
                     <input 
                        type="color" 
                        value={settings.primaryColor}
                        onChange={e => setSettings({...settings, primaryColor: e.target.value})}
                        className="w-16 h-16 rounded-full border-none p-0 cursor-pointer overflow-hidden shadow-2xl" 
                     />
                     <span className="text-[11px] font-mono font-bold tracking-widest text-[var(--color-text-muted)] uppercase">{settings.primaryColor}</span>
                  </div>
               </div>
               <div className="space-y-4">
                  <label className="text-[10px] uppercase font-black tracking-widest text-[#C5A056]">Nuance d'Accentuation</label>
                  <div className="flex items-center gap-6">
                     <input 
                        type="color" 
                        value={settings.accentColor}
                        onChange={e => setSettings({...settings, accentColor: e.target.value})}
                        className="w-16 h-16 rounded-full border-none p-0 cursor-pointer overflow-hidden shadow-2xl" 
                     />
                     <span className="text-[11px] font-mono font-bold tracking-widest text-[var(--color-text-muted)] uppercase">{settings.accentColor}</span>
                  </div>
               </div>
               <div className="space-y-4 md:col-span-2">
                  <label className="text-[10px] uppercase font-black tracking-widest text-[#C5A056]">Typographie Curatoriale</label>
                  <select 
                    value={settings.fontFamily}
                    onChange={e => setSettings({...settings, fontFamily: e.target.value})}
                    className="w-full bg-[var(--color-bg-main)] border border-[var(--color-border-strong)] rounded-2xl p-6 text-sm font-bold uppercase tracking-widest outline-none transition-all text-[var(--color-text-main)] appearance-none focus:border-[#C5A056]"
                  >
                     <option value="Cormorant Garamond">Cormorant Garamond (Serif Royal)</option>
                     <option value="Montserrat">Montserrat (Épure Moderne)</option>
                     <option value="Playfair Display">Playfair Display (Haute Couture)</option>
                  </select>
                  <div className="p-10 bg-[var(--color-bg-main)] rounded-2xl border border-[var(--color-border-subtle)] mt-8">
                    <p className="text-3xl italic" style={{ fontFamily: settings.fontFamily }}>La beauté est une harmonie de proportions et d'élégance.</p>
                  </div>
               </div>
            </div>
          </section>
        </div>

        {/* Right Column: Information/Security */}
        <div className="space-y-16">
          <section className="bg-[var(--color-bg-card)] p-12 rounded-[2.5rem] border border-[var(--color-border-subtle)] shadow-2xl space-y-10">
            <div className="flex items-center gap-4 border-b border-[var(--color-border-strong)] pb-8">
               <Shield size={24} className="text-[#C5A056]" strokeWidth={1} />
               <h2 className="text-sm font-black uppercase tracking-[0.3em] text-[var(--color-text-main)]">Cryptographie</h2>
            </div>
            <p className="text-[11px] text-[var(--color-text-muted)] font-bold uppercase tracking-widest leading-relaxed">
               Votre boutique est sanctuarisée par un certificat SSL actif. Toutes les données client sont protégées par chiffrement de niveau bancaire.
            </p>
            <div className="pt-4">
               <button className="text-[10px] font-black text-[#C5A056] uppercase tracking-[0.2em] underline decoration-2 underline-offset-8 decoration-[#C5A056]/30 hover:decoration-[#C5A056]">Révocation des accès Admin</button>
            </div>
          </section>

          <section className="bg-[var(--color-bg-alt)] p-12 rounded-[2.5rem] border border-[#C5A056]/20 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity">
              <CreditCard size={120} strokeWidth={1} className="text-[#C5A056]" />
            </div>
            <div className="relative space-y-8">
              <h2 className="text-2xl font-serif italic text-[var(--color-text-main)]">Privilège Artisan</h2>
              <p className="text-[11px] text-[var(--color-text-muted)] uppercase tracking-widest font-bold leading-relaxed">
                 Accès illimité aux fonctions IA, hébergement haute performance et personnalisation sans limites.
              </p>
              <div className="pt-4">
                <span className="text-[9px] font-black uppercase tracking-[0.3em] bg-[#C5A056] text-black px-6 py-2.5 rounded-full shadow-lg">FORMULE PRESTIGE</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

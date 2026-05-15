import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Mail, Plus, Sparkles, Send, Trash2, Tag } from 'lucide-react';
import { Coupon } from '../../../shared/types';
import { GoogleGenAI } from '@google/genai';
import { api } from '../../../lib/api';

export default function AdminPromotions() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResult, setAiResult] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  useEffect(() => {
    api.getPromotions().then(data => {
      setCoupons(data);
      setLoading(false);
    }).catch(() => {
      // Fallback for demo
      setCoupons([]);
      setLoading(false);
    });
  }, []);

  const generateEmailWithAI = async () => {
    if (!aiPrompt) return;
    setIsAiLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Rédige un email promotionnel élégant et luxueux pour une boutique de vêtements. 
        Sujet de la promotion: ${aiPrompt}. 
        Ton: Sophistiqué, court, incitatif. 
        Inclure un bouton d'appel à l'action.`,
      });
      setAiResult(response.text || '');
    } catch (err) {
      console.error(err);
      setAiResult("Erreur lors de la génération avec l'IA.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const sendEmail = async () => {
    if (!aiResult) return;
    try {
      await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: 'Tous les clients',
          subject: 'Nouvelle Promotion Exclusive',
          body: aiResult
        })
      });
      alert('Emails envoyés !');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-[#0A0A0A] min-h-screen p-8 lg:p-12 space-y-12 text-white">
      <div className="flex justify-between items-end">
        <div className="space-y-1">
          <h1 className="text-3xl font-serif tracking-tighter italic">Privilèges & Campagnes</h1>
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#C5A056] font-black">{coupons.length} CODES EXCLUSIFS ACTIFS</p>
        </div>
        <button className="bg-[#C5A056] text-black px-8 py-4 text-[10px] uppercase font-black tracking-widest hover:opacity-90 transition-all flex items-center gap-2 rounded-xl">
          <Plus size={16} /> Générer un Nouveau Code
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Coupon Management */}
        <div className="space-y-10">
          <h2 className="text-xl font-serif italic px-2">Curation des Coupons</h2>
          <div className="grid grid-cols-1 gap-6">
            {coupons.map((c) => (
              <div key={c.id} className="bg-[#121212] p-8 rounded-3xl border border-white/5 shadow-2xl flex justify-between items-center group hover:border-[#C5A056]/30 transition-all">
                 <div className="flex items-center gap-8">
                    <div className="w-16 h-16 bg-[#0F0F0F] rounded-2xl flex items-center justify-center text-gray-700 group-hover:bg-[#C5A056] group-hover:text-black transition-all border border-white/5">
                      <Tag size={28} strokeWidth={1} />
                    </div>
                    <div className="space-y-1">
                      <p className="text-xl font-mono font-black uppercase tracking-[0.2em] text-white group-hover:text-[#C5A056] transition-colors">{c.code}</p>
                      <p className="text-[10px] text-gray-600 font-black uppercase tracking-widest">Valeur: {c.discount}{c.type === 'percent' ? '%' : '€'} de réduction</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-6">
                    <div className={`px-4 py-1.5 rounded-full text-[9px] uppercase font-black tracking-[0.2em] border ${c.active ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}>
                      {c.active ? 'VALIDE' : 'EXPIRÉ'}
                    </div>
                    <button className="text-gray-800 hover:text-red-500 transition-colors">
                      <Trash2 size={20} />
                    </button>
                 </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Email Generator */}
        <div className="space-y-10">
          <h2 className="text-xl font-serif italic px-2 flex items-center gap-2">
            Rédaction Haute Couture <Sparkles size={18} className="text-[#C5A056] animate-pulse" />
          </h2>
          <div className="bg-[#0F0F0F] rounded-[2.5rem] border border-white/5 shadow-2xl overflow-hidden flex flex-col h-[600px]">
             <div className="p-10 border-b border-white/10 space-y-6 bg-white/[0.02]">
                <p className="text-[9px] uppercase font-black tracking-[0.4em] text-[#C5A056]">Intelligence Artificielle Styliste</p>
                <div className="flex gap-4">
                   <input 
                      placeholder="CONTEXTE: NOUVELLE COLLECTION HIVER..." 
                      className="flex-grow bg-[#121212] border border-white/10 rounded-2xl p-5 text-[10px] items-center uppercase font-black tracking-[0.2em] focus:ring-1 focus:ring-[#C5A056] focus:border-[#C5A056] outline-none text-white placeholder:text-gray-800"
                      value={aiPrompt}
                      onChange={(e) => setAiPrompt(e.target.value)}
                   />
                   <button 
                      onClick={generateEmailWithAI}
                      disabled={isAiLoading || !aiPrompt}
                      className="bg-white/10 border border-white/20 text-[#C5A056] px-8 rounded-2xl hover:bg-white/20 transition-all disabled:opacity-30 flex items-center justify-center p-5"
                   >
                      {isAiLoading ? <span className="animate-spin text-lg">◌</span> : <Sparkles size={20} />}
                   </button>
                </div>
             </div>
             
             <div className="flex-grow p-10 bg-[#0A0A0A] overflow-y-auto font-serif text-lg italic leading-relaxed text-gray-400 selection:bg-[#C5A056] selection:text-black">
                {aiResult ? (
                  <div className="whitespace-pre-wrap">{aiResult}</div>
                ) : (
                  <div className="h-full flex items-center justify-center text-[10px] uppercase tracking-[0.4em] text-gray-800 font-black font-sans not-italic text-center">
                    Prêt pour la création de votre message personnalisé
                  </div>
                )}
             </div>

             {aiResult && (
               <div className="p-8 bg-[#0F0F0F] border-t border-white/10 flex justify-end">
                  <button 
                    onClick={sendEmail}
                    className="bg-[#C5A056] text-black px-12 py-5 text-[10px] uppercase font-black tracking-[0.3em] hover:opacity-90 transition-all flex items-center gap-4 rounded-xl shadow-xl"
                  >
                    DIFFUSER LA CAMPAGNE <Send size={16} />
                  </button>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
}

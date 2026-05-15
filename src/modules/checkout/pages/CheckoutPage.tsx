import React, { useState } from 'react';
import { useCartStore } from '../../cart/store/cartStore';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Truck, CheckCircle2, ChevronRight, Lock } from 'lucide-react';
import { api } from '../../../lib/api';

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCartStore();
  const total = totalPrice();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<'online' | 'delivery'>('online');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
      return;
    }

    setIsProcessing(true);
    try {
      await api.createOrder({
        customer: { id: null, full_name: formData.name, email: formData.email }, // Simplification
        totalAmount: total,
        items: items.map(item => ({
          product_id: item.id,
          variant_id: item.variantId,
          quantity: item.quantity,
          price: item.price
        })),
        shippingAddress: {
          address: `${formData.address}, ${formData.city}, ${formData.zip}`,
          name: formData.name
        },
        paymentMethod,
      });
      
      setIsSuccess(true);
      clearCart();
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="h-[80vh] flex flex-col items-center justify-center space-y-8 px-6 text-center">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-20 h-20 bg-black text-white rounded-full flex items-center justify-center"
        >
           <CheckCircle2 size={40} />
        </motion.div>
        <div className="space-y-4">
          <h1 className="text-4xl font-serif italic">Merci pour votre commande</h1>
          <p className="text-sm font-light text-gray-400 max-w-sm mx-auto">
            Un email de confirmation vous a été envoyé. Votre commande sera expédiée sous peu.
          </p>
        </div>
        <button 
          onClick={() => navigate('/')} 
          className="border border-black px-10 py-5 text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-black hover:text-white transition-colors"
        >
          Retour à la boutique
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 min-h-screen">
      <div className="flex items-center gap-4 text-[10px] uppercase font-bold tracking-[0.2em] mb-16 text-gray-300">
        <span className={step === 1 ? 'text-black' : ''}>Expédition</span>
        <ChevronRight size={14} />
        <span className={step === 2 ? 'text-black' : ''}>Paiement</span>
        <ChevronRight size={14} />
        <span>Confirmation</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-16">
          {step === 1 ? (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-12"
            >
              <h2 className="text-3xl font-serif italic">Informations d'Expédition</h2>
              <div className="space-y-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest opacity-40">Nom Complet</label>
                  <input required name="name" value={formData.name} onChange={handleInputChange} className="w-full border-b border-gray-200 py-3 bg-transparent text-sm focus:border-black transition-colors outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest opacity-40">Adresse Email</label>
                  <input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full border-b border-gray-200 py-3 bg-transparent text-sm focus:border-black transition-colors outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest opacity-40">Adresse de Livraison</label>
                  <input required name="address" value={formData.address} onChange={handleInputChange} className="w-full border-b border-gray-200 py-3 bg-transparent text-sm focus:border-black transition-colors outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold tracking-widest opacity-40">Ville</label>
                    <input required name="city" value={formData.city} onChange={handleInputChange} className="w-full border-b border-gray-200 py-3 bg-transparent text-sm focus:border-black transition-colors outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold tracking-widest opacity-40">Code Postal</label>
                    <input required name="zip" value={formData.zip} onChange={handleInputChange} className="w-full border-b border-gray-200 py-3 bg-transparent text-sm focus:border-black transition-colors outline-none" />
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-12"
            >
              <h2 className="text-3xl font-serif italic">Méthode de Paiement</h2>
              <div className="space-y-6">
                <button 
                  type="button"
                  onClick={() => setPaymentMethod('online')}
                  className={`w-full flex items-center justify-between p-6 border transition-all ${paymentMethod === 'online' ? 'border-black bg-gray-50' : 'border-gray-100 hover:border-gray-200'}`}
                >
                  <div className="flex items-center gap-4">
                    <CreditCard size={20} />
                    <div className="text-left">
                      <p className="text-xs font-bold uppercase tracking-widest">Paiement Sécurisé en Ligne</p>
                      <p className="text-[10px] text-gray-400">Cartes Bancaires, PayPal</p>
                    </div>
                  </div>
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'online' ? 'border-black' : 'border-gray-200'}`}>
                    {paymentMethod === 'online' && <div className="w-2 h-2 bg-black rounded-full" />}
                  </div>
                </button>

                <button 
                  type="button"
                  onClick={() => setPaymentMethod('delivery')}
                  className={`w-full flex items-center justify-between p-6 border transition-all ${paymentMethod === 'delivery' ? 'border-black bg-gray-50' : 'border-gray-100 hover:border-gray-200'}`}
                >
                  <div className="flex items-center gap-4">
                    <Truck size={20} />
                    <div className="text-left">
                      <p className="text-xs font-bold uppercase tracking-widest">Paiement à la Livraison</p>
                      <p className="text-[10px] text-gray-400">Payer en espèces lors de la réception</p>
                    </div>
                  </div>
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'delivery' ? 'border-black' : 'border-gray-200'}`}>
                    {paymentMethod === 'delivery' && <div className="w-2 h-2 bg-black rounded-full" />}
                  </div>
                </button>
              </div>

              {paymentMethod === 'online' && (
                <div className="bg-gray-50 p-6 space-y-6">
                  <div className="flex items-center gap-2 text-[9px] uppercase font-bold tracking-widest text-gray-400">
                    <Lock size={12} /> Transactions cryptées et sécurisées
                  </div>
                  <div className="space-y-4">
                     <input placeholder="NUMÉRO DE CARTE" className="w-full bg-white border border-gray-200 p-4 text-[10px] outline-none" />
                     <div className="grid grid-cols-2 gap-4">
                        <input placeholder="MM/AA" className="w-full bg-white border border-gray-200 p-4 text-[10px] outline-none" />
                        <input placeholder="CVC" className="w-full bg-white border border-gray-200 p-4 text-[10px] outline-none" />
                     </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          <div className="flex gap-4">
            {step === 2 && (
              <button 
                type="button"
                onClick={() => setStep(1)}
                className="px-10 py-5 text-[10px] uppercase tracking-widest font-bold border border-black hover:bg-black hover:text-white transition-all"
              >
                Retour
              </button>
            )}
            <button 
              type="submit"
              disabled={isProcessing}
              className="flex-grow bg-black text-white px-10 py-5 text-[10px] uppercase font-bold tracking-[0.2em] hover:bg-black/80 transition-all flex items-center justify-center"
            >
              {isProcessing ? 'TRAITEMENT...' : step === 1 ? 'CONTINUER AU PAIEMENT' : 'CONFIRMER LA COMMANDE'}
            </button>
          </div>
        </form>

        {/* Order Summary */}
        <div className="hidden lg:block">
          <div className="bg-white p-12 sticky top-32 space-y-12">
            <h3 className="text-xs uppercase tracking-widest font-bold border-b border-gray-50 pb-6">Votre Panier</h3>
            <div className="space-y-6 max-h-[300px] overflow-y-auto pr-4 no-scrollbar">
              {items.map(item => (
                <div key={item.id} className="flex justify-between items-center group">
                  <div className="flex gap-4">
                    <div className="w-12 h-16 bg-gray-100 flex-shrink-0">
                       <img src={item.image} className="w-full h-full object-cover" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold uppercase tracking-tight">{item.name}</p>
                      <p className="text-[9px] text-gray-400 uppercase tracking-widest">M x {item.quantity}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-serif">{item.price * item.quantity}€</span>
                </div>
              ))}
            </div>
            <div className="space-y-6 pt-10 border-t border-gray-100">
               <div className="flex justify-between text-[10px] uppercase font-bold tracking-widest text-gray-400">
                 <span>Sous-total</span>
                 <span>{total}€</span>
               </div>
               <div className="flex justify-between text-[10px] uppercase font-bold tracking-widest text-gray-400">
                 <span>Livraison</span>
                 <span className="text-black">OFFERTE</span>
               </div>
               <div className="flex justify-between text-xl font-serif pt-6 border-t border-gray-900 border-dashed">
                 <span>Total</span>
                 <span>{total}€</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

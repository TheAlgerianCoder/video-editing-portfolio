"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Video, ShoppingCart, Sparkles, Briefcase } from 'lucide-react';

interface BriefingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BriefingModal({ isOpen, onClose }: BriefingModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    scope: '',
    budget: '',
    name: '',
    email: '',
    message: ''
  });

  const handleNext = () => setStep((prev) => prev + 1);
  const handleBack = () => setStep((prev) => prev - 1);

  // You will replace this URL with your Formspree/Web3Forms endpoint later
  const formActionUrl = "https://formspree.io/f/YOUR_FORM_ID_HERE";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100]"
          />

          {/* Modal Container - Updated for mobile and premium dark mode */}
          <motion.div 
            initial={{ opacity: 0, y: '100%', scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: '100%', scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-0 sm:bottom-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 w-full sm:w-[500px] bg-[#0A0A0A] sm:rounded-3xl rounded-t-3xl border border-white/[0.08] shadow-2xl z-[101] overflow-hidden font-sans text-[#f5f5f5] pb-safe"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-white/[0.05]">
              <div className="flex gap-3 items-center">
                <div className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-pulse shadow-[0_0_10px_rgba(249,115,22,0.6)]" />
                <h3 className="text-sm font-bold uppercase tracking-widest text-neutral-200">Briefing Projet</h3>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors text-neutral-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form Content */}
            <div className="p-6 md:p-8 relative min-h-[380px]">
              <form action={formActionUrl} method="POST">
                
                {/* Step 1: Project Scope */}
                {step === 1 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                    <h4 className="text-base font-bold tracking-tight mb-4">1. Quel est votre besoin principal ?</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { id: 'ai-ugc', label: 'AI-Driven UGC & Ads', icon: <Sparkles className="w-5 h-5" /> },
                        { id: 'ecommerce', label: 'E-commerce Content', icon: <ShoppingCart className="w-5 h-5" /> },
                        { id: 'shorts', label: 'Organic Shorts / Reels', icon: <Video className="w-5 h-5" /> },
                        { id: 'b2b', label: 'B2B & Corporate', icon: <Briefcase className="w-5 h-5" /> }
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => { setFormData({ ...formData, scope: item.label }); handleNext(); }}
                          className={`flex flex-col gap-3 p-5 rounded-2xl border text-left transition-all ${
                            formData.scope === item.label 
                              ? 'border-orange-500 bg-orange-500/10 text-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.1)]' 
                              : 'border-white/[0.05] bg-[#111111] hover:bg-white/[0.05] text-neutral-300'
                          }`}
                        >
                          {item.icon}
                          <span className="text-sm font-bold">{item.label}</span>
                        </button>
                      ))}
                    </div>
                    <input type="hidden" name="Project_Scope" value={formData.scope} />
                  </motion.div>
                )}

                {/* Step 2: Budget */}
                {step === 2 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                    <h4 className="text-base font-bold tracking-tight mb-4">2. Quel est votre budget alloué ?</h4>
                    <div className="flex flex-col gap-3">
                      {['< 500€', '500€ - 1500€', '1500€ - 3000€', '3000€ +'].map((budget) => (
                        <button
                          key={budget}
                          type="button"
                          onClick={() => { setFormData({ ...formData, budget }); handleNext(); }}
                          className={`w-full p-5 rounded-2xl border text-left transition-all text-sm font-bold ${
                            formData.budget === budget 
                              ? 'border-orange-500 bg-orange-500/10 text-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.1)]' 
                              : 'border-white/[0.05] bg-[#111111] hover:bg-white/[0.05] text-neutral-300'
                          }`}
                        >
                          {budget}
                        </button>
                      ))}
                    </div>
                    <input type="hidden" name="Budget" value={formData.budget} />
                    <button type="button" onClick={handleBack} className="text-xs uppercase font-bold tracking-widest text-neutral-500 mt-4 hover:text-white transition-colors">← Retour</button>
                  </motion.div>
                )}

                {/* Step 3: Details */}
                {step === 3 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                    <h4 className="text-base font-bold tracking-tight mb-4">3. Dernières informations</h4>
                    
                    <div className="space-y-4">
                      {/* Inputs updated to text-base to prevent mobile zooming */}
                      <input 
                        type="text" name="Name" required placeholder="Votre nom / Entreprise" 
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-[#111111] border border-white/[0.05] rounded-xl p-4 text-base text-white placeholder-neutral-500 focus:outline-none focus:border-orange-500/50 transition-all shadow-inner"
                      />
                      <input 
                        type="email" name="Email" required placeholder="Email de contact" 
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-[#111111] border border-white/[0.05] rounded-xl p-4 text-base text-white placeholder-neutral-500 focus:outline-none focus:border-orange-500/50 transition-all shadow-inner"
                      />
                      <textarea 
                        name="Message" required placeholder="Parlez-moi de votre projet (liens, assets, délais...)" rows={4}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        className="w-full bg-[#111111] border border-white/[0.05] rounded-xl p-4 text-base text-white placeholder-neutral-500 focus:outline-none focus:border-orange-500/50 transition-all shadow-inner resize-none"
                      />
                    </div>

                    <div className="flex justify-between items-center mt-8">
                      <button type="button" onClick={handleBack} className="text-xs uppercase font-bold tracking-widest text-neutral-500 hover:text-white transition-colors">← Retour</button>
                      <button type="submit" className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-rose-600 text-white text-sm font-bold px-6 py-3 rounded-xl hover:brightness-110 active:scale-95 transition-all tracking-wide shadow-[0_4px_15px_rgba(249,115,22,0.3)]">
                        Envoyer <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
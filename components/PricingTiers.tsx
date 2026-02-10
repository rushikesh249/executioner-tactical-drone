'use client';

import { motion } from 'framer-motion';
import { droneData } from '@/data/droneData';

export default function PricingTiers() {
    return (
        <section className="py-32 bg-black text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-900/20 to-black pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-bold font-space mb-6">ACQUISITION OPTIONS</h2>
                    <p className="text-xl text-gray-400 font-rajdhani">Select your transformational capability level.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {droneData.pricing.map((tier, index) => (
                        <motion.div
                            key={tier.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className={`relative bg-zinc-900/30 backdrop-blur-md border ${index === 1 ? 'border-exec-blue/50 shadow-[0_0_30px_rgba(0,122,255,0.1)]' : 'border-white/10'} rounded-2xl p-8 hover:border-white/30 transition-all group`}
                        >
                            {index === 1 && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-exec-blue text-white text-xs font-bold font-space px-4 py-1 rounded-full tracking-widest">
                                    RECOMMENDED
                                </div>
                            )}

                            <h3 className="text-2xl font-bold font-space mb-2">{tier.name}</h3>
                            <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 mb-8 font-rajdhani">
                                {tier.price}
                            </div>

                            <ul className="space-y-4 mb-8">
                                {tier.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-3 text-gray-300 font-rajdhani">
                                        <div className={`w-1.5 h-1.5 rounded-full ${index === 1 ? 'bg-exec-blue' : 'bg-white/50'}`} />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <button className={`w-full py-4 font-bold font-space text-sm tracking-widest rounded-xl transition-all ${index === 1 ? 'bg-exec-blue text-white hover:bg-blue-600' : 'bg-white/5 hover:bg-white/10 text-white'}`}>
                                SELECT CONFIGURATION
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

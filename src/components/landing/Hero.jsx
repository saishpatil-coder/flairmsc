import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { ComplianceBadge } from '../ui/ComplianceBadge';
import { ArrowRight, Zap, CheckCircle2, Activity } from 'lucide-react';

export const Hero = () =>
{
    return (
        <div className="relative bg-slate-50 dark:bg-gray-950 transition-colors duration-300 overflow-hidden">

            {/* --- Background Layers --- */}
            <div className="absolute inset-0 z-0">
                {/* 1. Subtle Technical Grid Overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

                {/* 2. Animated Mesh Gradient Glows */}
                <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-blue-500/10 dark:bg-blue-600/5 blur-[120px] animate-pulse" />
                <div className="absolute bottom-[-10%] right-[20%] w-[50%] h-[50%] rounded-full bg-[#fd7e14]/10 dark:bg-orange-600/5 blur-[100px] animate-pulse delay-700" />
            </div>

            <section className="relative z-10 pt-3 pb-16 sm:pb-24 lg:pt-20">
                <Container>
                    <div className="grid grid-cols-1 mx-auto lg:max-w-full lg:items-center lg:grid-cols-2 gap-y-12 lg:gap-x-16">

                        {/* Left Column: Content & Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="text-center lg:text-left"
                        >
                            <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold uppercase tracking-widest">
                                <Activity size={12} className="animate-pulse" /> Live Operations
                            </div>

                            <ComplianceBadge />

                            <h1 className="mt-6 text-4xl font-black leading-tight text-brand-navy dark:text-white sm:text-5xl sm:leading-tight lg:leading-[1.1] lg:text-7xl tracking-tighter">
                                Smart Energy for <br />
                                <span className="text-brand-solar">Next-Gen</span> Farming.
                            </h1>

                            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 font-medium leading-relaxed">
                                A Multi-State Co-Operative Society registered under MSCS Act, 2002.
                                We bring together Solar, Agri, and Tech to empower local communities.
                            </p>

                            <form action="#" className="mt-8 sm:mt-10 group">
                                <div className="relative p-2 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-300 dark:border-gray-800 rounded-2xl focus-within:ring-2 focus-within:ring-brand-solar transition-all shadow-sm">
                                    <input
                                        type="email"
                                        placeholder="Enter email to get society updates"
                                        className="block w-full px-4 py-4 text-gray-900 dark:text-white placeholder-gray-500 bg-transparent outline-none sm:border-none"
                                        required
                                    />
                                    <div className="mt-4 sm:mt-0 sm:absolute sm:inset-y-0 sm:right-0 sm:flex sm:items-center sm:pr-2">
                                        <Button variant="solar" className="w-full sm:w-auto px-8 py-3 flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20">
                                            Get Started <ArrowRight size={18} />
                                        </Button>
                                    </div>
                                </div>
                            </form>

                            <div className="flex items-center justify-center mt-10 space-x-8 lg:justify-start sm:space-x-12">
                                <div className="flex items-center">
                                    <p className="text-3xl font-bold text-brand-navy dark:text-white sm:text-4xl tracking-tighter">25Cr</p>
                                    <p className="ml-3 text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-tight text-left">
                                        Authorized <br /> Capital
                                    </p>
                                </div>

                                <div className="hidden sm:block w-px h-10 bg-gray-200 dark:bg-gray-800" />

                                <div className="flex items-center">
                                    <p className="text-3xl font-bold text-brand-navy dark:text-white sm:text-4xl tracking-tighter">02</p>
                                    <p className="ml-3 text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-tight text-left">
                                        Operational <br /> States
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Column: Visual Component */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative"
                        >
                            {/* Decorative Background Glow for Image */}
                            <div className="absolute inset-0 bg-brand-solar/20 blur-[80px] -z-10 rounded-full scale-75" />

                            {/* Image with Organic Styling */}
                            <div
                                className="relative w-full aspect-square overflow-hidden shadow-2xl transition-all duration-700 border-4 border-white dark:border-gray-800"
                                style={{
                                    borderRadius: '7% 7% 7% 7% / 7% 7% 7% 7%',
                                    animation: 'morph 15s ease-in-out infinite'
                                }}
                            >
                                <img
                                    src="solar.jpg"
                                    alt="Flair Solar Innovation"
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-tr from-brand-navy/40 to-transparent" />
                            </div>

                            {/* Floating "Developer-Style" Tech Card */}
                            <div className="absolute -bottom-4 -left-4 md:bottom-10 md:-left-10 p-5 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 max-w-[200px]">
                                <div className="flex items-center gap-2 text-emerald-500 mb-2">
                                    <Zap size={18} fill="currentColor" />
                                    <span className="text-xs font-bold uppercase tracking-tighter">Live Status</span>
                                </div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-300 leading-tight">
                                    Monitoring 1.2MW across solar-integrated farms.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </Container>
            </section>
        </div>
    );
};
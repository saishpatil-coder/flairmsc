// src/components/layout/Navbar.jsx
import React, { useState } from 'react';
import { Menu, X, ChevronDown, Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';

const SECTORS = [
    { name: 'Solar Energy', href: '#solar' },
    { name: 'Agriculture', href: '#agri' },
    { name: 'Education', href: '#edu' },
    { name: 'Software', href: '#software' },
];

export const Navbar = () =>
{
    const [isOpen, setIsOpen] = useState(false);
    const { isDark, toggleTheme } = useTheme();

    return (
        /* Changed bg-white to bg-slate-100 (Light Mode) 
           Changed bg-gray-900 to bg-[#00153D] (Solid Custom Navy for Dark Mode)
        */
        <nav className="sticky top-0 z-50 w-full transition-colors duration-300 border-b bg-amber-600 dark:bg-[#00153D] border-slate-200 dark:border-blue-900 shadow-md">
            <Container className="flex justify-between items-center h-20">

                {/* Logo Section */}
                <div className="flex items-center gap-3 group cursor-pointer">
                    <div className="w-10 h-10 bg-[#002366] dark:bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg">
                        F
                    </div>
                    <span className="font-black text-xl tracking-tighter text-[#002366] dark:text-white">
                        FLAIR MSC
                    </span>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <div className="relative group">
                        <button className="flex items-center gap-1 font-bold text-sm text-slate-700 dark:text-slate-200 hover:text-brand-solar transition-colors uppercase tracking-wider">
                            Sectors <ChevronDown size={14} />
                        </button>

                        {/* Dropdown Menu */}
                        <div className="absolute top-full -left-4 w-56 bg-white dark:bg-[#002366] shadow-2xl rounded-xl border border-slate-200 dark:border-blue-800 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all p-2">
                            {SECTORS.map((s) => (
                                <a key={s.name} href={s.href} className="block px-4 py-3 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-blue-800 rounded-lg">
                                    {s.name}
                                </a>
                            ))}
                        </div>
                    </div>

                    <a href="#about" className="font-bold text-sm text-slate-700 dark:text-slate-200 hover:text-brand-solar uppercase tracking-wider">About</a>
                    <a href="#compliance" className="font-bold text-sm text-slate-700 dark:text-slate-200 hover:text-brand-solar uppercase tracking-wider">Compliance</a>

                    <div className="h-6 w-px bg-slate-300 dark:bg-blue-800" />

                    <div className="flex items-center gap-4">
                        <button
                            onClick={toggleTheme}
                            className="p-2.5 bg-slate-200 dark:bg-blue-900/50 text-slate-700 dark:text-yellow-400 rounded-xl hover:scale-110 transition-transform"
                        >
                            {isDark ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                        <Button variant="solar">Join Now</Button>
                    </div>
                </div>

                {/* Mobile Toggle */}
                <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-slate-900 dark:text-white">
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </Container>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-slate-100 dark:bg-[#00153D] border-t border-slate-200 dark:border-blue-900 p-6 space-y-4">
                    {SECTORS.map((s) => (
                        <a key={s.name} href={s.href} className="block font-bold text-slate-700 dark:text-slate-200 uppercase tracking-widest">{s.name}</a>
                    ))}
                    <Button variant="solar" className="w-full">Join Now</Button>
                </div>
            )}
        </nav>
    );
};
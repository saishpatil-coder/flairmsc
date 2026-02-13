// src/components/layout/Footer.jsx
import { Container } from '../ui/Container';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

export const Footer = () => (
    <footer className="bg-gray-50 dark:bg-[#0b1120] pt-20 pb-10 border-t dark:border-gray-800 transition-colors">
        <Container>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                <div className="col-span-1 md:col-span-1">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="w-8 h-8 bg-[#002366] rounded flex items-center justify-center text-white font-bold">F</div>
                        <span className="font-bold text-lg dark:text-white">FLAIR MSC</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                        Registered Multi-State Co-Operative Society empowering Maharashtra and Karnataka through sustainable energy and modern tech.
                    </p>
                </div>

                <div>
                    <h4 className="font-bold text-gray-900 dark:text-white mb-6 uppercase text-xs tracking-widest">Office</h4>
                    <ul className="space-y-4 text-sm text-gray-600 dark:text-gray-400">
                        <li className="flex gap-3"><MapPin size={18} className="shrink-0 text-[#002366] dark:text-blue-400" /> 511/1A, G-13, Centre Point Complex, Station Road, Kolhapur-416001</li>
                        <li className="flex items-center gap-3"><Phone size={18} className="text-[#002366] dark:text-blue-400" /> +91 (Request Contact)</li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-gray-900 dark:text-white mb-6 uppercase text-xs tracking-widest">Quick Links</h4>
                    <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                        <li><a href="#" className="hover:text-[#002366] dark:hover:text-white flex items-center gap-2">Bye-Laws <ExternalLink size={12} /></a></li>
                        <li><a href="#" className="hover:text-[#002366] dark:hover:text-white">Annual Reports</a></li>
                        <li><a href="#" className="hover:text-[#002366] dark:hover:text-white">Board of Directors</a></li>
                    </ul>
                </div>

                <div className="bg-[#002366] p-6 rounded-2xl text-white">
                    <h4 className="font-bold mb-4">Legal Compliance</h4>
                    <p className="text-xs text-blue-100 opacity-80 mb-4 leading-relaxed">
                        Registered under MSCS Act, 2002. Reg No: MSCS/CR/1135/2014. We do not raise deposits or provide housing credit.
                    </p>
                    <div className="text-[10px] font-mono opacity-50 uppercase tracking-tighter">Verified Society</div>
                </div>
            </div>

            <div className="pt-8 border-t dark:border-gray-800 text-center text-xs text-gray-400 uppercase tracking-widest">
                © 2026 Flair Solar Multi-State Co-Operative Society Ltd.
            </div>
        </Container>
    </footer>
);
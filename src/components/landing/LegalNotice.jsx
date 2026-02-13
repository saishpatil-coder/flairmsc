// src/components/landing/LegalNotice.jsx
import { ShieldAlert } from 'lucide-react';
import { Container } from '../ui/Container';

export const LegalNotice = () => (
    <section className="py-12 bg-blue-50 dark:bg-blue-900/10 transition-colors">
        <Container className="flex flex-col md:flex-row items-center gap-6">
            <div className="p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-sm">
                <ShieldAlert className="text-[#002366] dark:text-blue-400 w-8 h-8" />
            </div>
            <div>
                <h4 className="font-bold text-[#002366] dark:text-white">Statutory Disclosure</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    As per MSCS Act 2002, Flair Solar MSC is a service-oriented co-operative and <strong>does not</strong> accept public deposits or provide credit/housing banking services.
                </p>
            </div>
        </Container>
    </section>
);
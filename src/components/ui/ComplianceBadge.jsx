// src/components/ui/ComplianceBadge.jsx
import { ShieldCheck } from 'lucide-react';

export const ComplianceBadge = () => (
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800">
        <ShieldCheck className="w-4 h-4 text-[#002366] dark:text-blue-400" />
        <span className="text-xs font-bold uppercase tracking-wider text-[#002366] dark:text-blue-300">
            Reg No: MSCS/CR/1135/2014
        </span>
    </div>
);
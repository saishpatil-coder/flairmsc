// src/components/landing/StatItem.jsx
export const StatItem = ({ label, value, suffix = "" }) => (
    <div className="text-center p-6">
        <div className="text-4xl md:text-5xl font-black text-[#002366] dark:text-white mb-2">
            {value}<span className="text-[#fd7e14]">{suffix}</span>
        </div>
        <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest">
            {label}
        </p>
    </div>
);
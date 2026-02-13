// src/components/ui/Heading.jsx
import { cn } from "../../lib/utils";

export const Heading = ({ children, subtitle, className }) => (
    <div className={cn("mb-12", className)}>
        <h2 className="text-3xl md:text-4xl font-bold text-[#002366] dark:text-white tracking-tight">
            {children}
        </h2>
        {subtitle && <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl leading-relaxed">{subtitle}</p>}
    </div>
);
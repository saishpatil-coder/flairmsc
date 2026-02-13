// src/components/ui/Button.jsx
import { cn } from "../../lib/utils";

export const Button = ({ children, variant = "primary", className, ...props }) =>
{
    const variants = {
        primary: "bg-[#002366] text-white hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500",
        outline: "border-2 border-[#002366] text-[#002366] hover:bg-blue-50 dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-900/20",
        solar: "bg-[#fd7e14] text-white hover:bg-orange-600 dark:bg-orange-500",
    };

    return (
        <button className={cn("px-6 py-2.5 rounded-full font-semibold transition-all active:scale-95", variants[variant], className)} {...props}>
            {children}
        </button>
    );
};
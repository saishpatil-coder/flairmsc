// src/components/ui/Container.jsx
import { cn } from "../../lib/utils";

export const Container = ({ children, className }) => (
    <div className={cn("max-w-7xl mx-auto px-6 lg:px-8 transition-colors duration-300", className)}>
        {children}
    </div>
);
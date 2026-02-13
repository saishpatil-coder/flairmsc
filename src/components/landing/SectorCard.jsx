// src/components/landing/SectorCard.jsx
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export const SectorCard = ({ icon: Icon, title, description, accentColor }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="group p-8 rounded-3xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl transition-all duration-300"
    >
        <div className={cn(
            "w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-colors",
            accentColor
        )}>
            <Icon className="text-white w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-[#fd7e14] transition-colors">
            {title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
            {description}
        </p>
    </motion.div>
);
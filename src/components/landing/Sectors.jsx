import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import { Sun, Leaf, GraduationCap, Code2, ArrowRight, Droplets, Droplet } from 'lucide-react';
import { Container } from '../ui/Container';
import { Heading } from '../ui/Heading';
import { Link } from 'react-router-dom'; // <-- Imported Link for routing

// Added 'href' to the destructured props
export const SectorCard = ({ icon: Icon, title, description, accentColor, products, href }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="group p-8 rounded-3xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
    >
        <div className={cn(
            "w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-colors",
            accentColor
        )}>
            <Icon className="text-white dark:text-white w-6 h-6" />
        </div>

        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-[#fd7e14] transition-colors">
            {title}
        </h3>

        <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm mb-6 flex-grow">
            {description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
            {products?.map((product, index) => (
                <span
                    key={index}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg bg-gray-50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600 hover:border-[#fd7e14] dark:hover:border-[#fd7e14] transition-colors"
                >
                    {product}
                </span>
            ))}
        </div>

        {/* Changed from <button> to <Link> and added 'to={href}' */}
        <Link
            to={href}
            className="w-full mt-auto flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gray-50 hover:bg-gray-100 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-semibold text-sm transition-all border border-gray-200 dark:border-gray-600 group-hover:border-[#fd7e14] group-hover:text-[#fd7e14] dark:group-hover:border-[#fd7e14] dark:group-hover:text-[#fd7e14]"
        >
            View All Products
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
    </motion.div>
);

// Added a unique 'href' to each sector object
const SECTORS_DATA = [
    {
        icon: Sun,
        title: "Solar Energy",
        description: "Grid-connected power plants and community solar solutions for rural electrification.",
        accentColor: "bg-brand-solar dark:bg-orange-600",
        products: ["Power Plant", "Hoarding Light ", "Solar Home Light"],
        href: "/sectors/solar" // <-- Route path
    }, {
        icon: Droplet,
        title: "Water Treatment & RO Systems",
        description: "High-capacity industrial and commercial reverse osmosis systems for reliable purification and mineral water production.",
        accentColor: "bg-brand-water dark:bg-cyan-600",
        products: [
            "RO Plant",
            "Mineral Water Plant",
            "Commercial RO (500 LPH)",
        ],
        href: "/sectors/water-treatment"
    },
    {
        icon: Leaf,
        title: "Smart Agriculture",
        description: "Integrating IoT and sustainable tech to boost crop yields for our farmer members.",
        accentColor: "bg-brand-agri dark:bg-green-600",
        products: ["Soil Sensors", "Drip Irrigation", "Drone Mapping"],
        href: "/sectors/agriculture" // <-- Route path
    },
    {
        icon: GraduationCap,
        title: "Education",
        description: "Empowering communities with technical skills and co-operative management training.",
        accentColor: "bg-brand-edu dark:bg-blue-600",
        products: ["Skill Workshops", "LMS Platform", "Co-op Training"],
        href: "/sectors/education" // <-- Route path
    },
    {
        icon: Code2,
        title: "Software Solutions",
        description: "Building digital infrastructure for co-operative transparency and smart service centers.",
        accentColor: "bg-brand-soft dark:bg-slate-600",
        products: ["Smart Service Center", "Co-op ERP", "Transparency Portal"],
        href: "/sectors/software" // <-- Route path
    }
];

export const Sectors = () =>
{
    return (
        <section id="sectors" className="py-24 bg-gray-50 dark:bg-gray-950 transition-colors">
            <Container>
                <Heading
                    subtitle="Our multi-state initiatives are designed to create a circular economy of energy and knowledge."
                    className="text-center mx-auto"
                >
                    Sectors We Work In
                </Heading>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {SECTORS_DATA.map((sector, index) => (
                        <SectorCard key={index} {...sector} />
                    ))}
                </div>
            </Container>
        </section>
    );
};
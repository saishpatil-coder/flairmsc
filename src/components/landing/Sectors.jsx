import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import { Sun, Leaf, GraduationCap, Code2 } from 'lucide-react';
import { Container } from '../ui/Container';
import { Heading } from '../ui/Heading';

// 1. New Sector Section Component
export const SectorSection = ({ icon: Icon, title, description, accentColor, products }) =>
{
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="mb-32 last:mb-0"
        >
            {/* Sector Header */}
            <div className="flex flex-col md:flex-row md:items-center gap-6 mb-12">
                <div className={cn(
                    "w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 shadow-sm",
                    accentColor
                )}>
                    <Icon className="text-white dark:text-white w-8 h-8" />
                </div>
                <div>
                    <h3 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">
                        {title}
                    </h3>
                    <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl leading-relaxed">
                        {description}
                    </p>
                </div>
            </div>

            {/* Big Product Cards Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {products?.map((product, index) => (
                    <motion.div
                        key={index}
                        whileHover={{ y: -8 }}
                        className="group flex flex-col rounded-[2rem] overflow-hidden bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-2xl transition-all duration-500"
                    >
                        {/* Big Image Container */}
                        <div className="relative h-72 md:h-80 overflow-hidden bg-gray-100 dark:bg-gray-700">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            {/* Optional subtle overlay gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        </div>

                        {/* Product Details */}
                        <div className="p-8 md:p-10 flex-grow flex flex-col justify-center">
                            <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-[#fd7e14] transition-colors">
                                {product.name}
                            </h4>
                            <p className="text-gray-600 dark:text-gray-400 text-base md:text-lg leading-relaxed">
                                {product.description}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

// 2. Upgraded SECTORS_DATA with high-res images and robust descriptions
const SECTORS_DATA = [
    {
        icon: Sun,
        title: "Solar Energy",
        description: "Grid-connected power plants and community solar solutions designed to drive rural electrification and sustainable development.",
        accentColor: "bg-brand-solar dark:bg-orange-600",
        products: [
            {
                name: "Grid Inverters",
                description: "High-efficiency smart inverters designed for seamless grid integration, providing maximum energy conversion and real-time telemetry.",
                image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=1200&q=80" // Increased resolution for big cards
            },
            {
                name: "Solar Array Systems",
                description: "Durable monocrystalline panels equipped with maximum power point tracking to ensure optimal energy yield in varying weather conditions.",
                image: "https://images.unsplash.com/photo-1509391366360-1e97f52ce23b?w=1200&q=80"
            }
        ]
    },
    {
        icon: Leaf,
        title: "Smart Agriculture",
        description: "Integrating IoT and sustainable tech to boost crop yields, optimize resource management, and empower our farmer members.",
        accentColor: "bg-brand-agri dark:bg-green-600",
        products: [
            {
                name: "Water-Carbon Nexus Monitor",
                description: "Advanced IoT sensors optimizing water usage and tracking the carbon footprint, built specifically for the demands of the sugarcane processing industry.",
                image: "https://images.unsplash.com/photo-1530836369250-ef71a3f5e481?w=1200&q=80"
            },
            {
                name: "Precision Drip Irrigation",
                description: "Automated, data-driven water delivery systems tailored to the exact needs of high-yield cash crops, reducing water waste by up to 40%.",
                image: "https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?w=1200&q=80"
            }
        ]
    },
    {
        icon: GraduationCap,
        title: "Education",
        description: "Empowering local communities with robust technical skills, vocational training, and modern co-operative management practices.",
        accentColor: "bg-brand-edu dark:bg-blue-600",
        products: [
            {
                name: "Co-op Learning Portal",
                description: "A comprehensive digital LMS platform providing on-demand co-operative management certifications and interactive technical workshops.",
                image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=1200&q=80"
            },
            {
                name: "Vocational Skill Kits",
                description: "Hands-on hardware and software training modules designed to prepare rural youth for the rapidly evolving modern digital economy.",
                image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&q=80"
            }
        ]
    },
    {
        icon: Code2,
        title: "Software Solutions",
        description: "Building scalable digital infrastructure to ensure co-operative transparency, operational efficiency, and modernized member services.",
        accentColor: "bg-brand-soft dark:bg-slate-600",
        products: [
            {
                name: "Smart Service Center Management System",
                description: "A robust full-stack web application architected to streamline multi-state service center operations, dynamic scheduling, and automated resource allocation.",
                image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80"
            },
            {
                name: "Member Transparency App",
                description: "A secure mobile platform allowing co-op members to track dividends in real-time, access agricultural services, and participate in digital voting.",
                image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80"
            }
        ]
    }
];

// 3. Main Sectors Wrapper
export const Sectors = () =>
{
    return (
        <section id="sectors" className="py-24 md:py-32 bg-gray-50 dark:bg-gray-950 transition-colors">
            <Container>
                {/* Main Section Heading */}
                <div className="mb-24">
                    <Heading
                        subtitle="Our multi-state initiatives are designed to create a circular economy of energy and knowledge."
                        className="text-center mx-auto"
                    >
                        Sectors We Work In
                    </Heading>
                    <div className="w-24 h-1 bg-[#fd7e14] mx-auto mt-6 rounded-full" />
                </div>

                {/* Iterate through each sector to create dedicated sections */}
                <div>
                    {SECTORS_DATA.map((sector, index) => (
                        <SectorSection key={index} {...sector} />
                    ))}
                </div>
            </Container>
        </section>
    );
};
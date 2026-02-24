import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Container } from '../ui/Container';

// We can store the data here, or eventually move it to a dedicated constants file.
const SECTOR_DETAILS = {
    solar: {
        title: "Solar Energy",
        subtitle: "Sustainable and off-grid solar solutions for rural electrification and industrial power.",
        themeColor: "text-[#fd7e14]",
        products: [
            {
                name: "Solar Power Plant",
                description: "A solar power plant is a facility that converts solar radiation, made up of light, heat, and ultraviolet radiation, into electricity suitable to be supplied to homes and industries. When the sun shines onto a solar panel, energy from the sunlight is absorbed by the PV cells in the panel. This energy creates electrical charges that move in response to an internal electrical field in the cell, causing electricity to flow.",
                image: "https://images.unsplash.com/photo-1509391366360-1e97f52ce23b?w=800&q=80"
            },
            {
                name: "Solar Home Light System",
                description: "Solar Home Lighting System: Home lighting System is powered by solar energy using solar cells that convert solar energy (sunlight) directly to electricity DC. The electricity can be directly used by DC appliances or can be stored in batteries and used for the purpose of lighting whenever required.",
                image: "https://images.unsplash.com/photo-1513692141685-f6a461523924?w=800&q=80"
            },
            {
                name: "Solar Hoarding Light System",
                description: 'The "Photovoltaic" (PV) cells gather energy – during daylight hours, the units use sunlight to charge their internal batteries using a solar cell. – The solar HORDING light turns on – most solar lights have built-in sensors to detect low light i.e. at dusk. This triggers the cell to power the battery and turn on the light.',
                image: "https://images.unsplash.com/photo-1592833159057-6fc10bc399d8?w=800&q=80"
            },
            {
                name: "Solar High Mast Light",
                description: "High-efficiency, elevated solar lighting solutions designed to illuminate large public areas, industrial zones, and intersections reliably without grid dependency.",
                image: "https://images.unsplash.com/photo-1542338106-aa924b127cc9?w=800&q=80"
            },
            {
                name: "Solar Street Light",
                description: "Integrated, off-grid public illumination systems featuring robust solar panels and LED fixtures for continuous, sustainable street lighting.",
                image: "https://images.unsplash.com/photo-1621251919114-118bd096ddf1?w=800&q=80"
            },
            {
                name: "Solar Lantern",
                description: "Portable, durable solar-powered lanterns ideal for emergency lighting, camping, and rural applications lacking reliable grid access.",
                image: "https://images.unsplash.com/photo-1526685828453-2900f6b490d1?w=800&q=80"
            }
        ]
    },
    "water-treatment": {
        title: "Water Treatment & RO Systems",
        subtitle: "Advanced industrial and commercial reverse osmosis systems for high-capacity purification and mineral water production.",
        themeColor: "text-cyan-600",
        products: [
            {
                name: "Industrial RO Water Purifier",
                description: "Our Industrial RO Water Purifier systems are designed for continuous, high-volume water purification in factories, processing plants, and manufacturing facilities. The system incorporates multi-stage filtration including sediment filtration, activated carbon treatment, high-pressure RO membranes, and post-treatment polishing units. It effectively removes dissolved solids (TDS), heavy metals, chemicals, and microbial contaminants to ensure consistent and safe output water quality.",
                image: "https://images.unsplash.com/photo-1518534241689-d1cfdf6be48b?w=800&q=80"
            },
            {
                name: "Industrial Reverse Osmosis Plant",
                description: "Industrial Reverse Osmosis Plants provide complete large-scale water purification solutions with capacities ranging from 500 LPH to 10,000+ LPH. Equipped with high-efficiency membranes, precision pressure pumps, and automated monitoring systems, these plants ensure stable performance for industries such as pharmaceuticals, textiles, food processing, and chemical production. The modular design allows scalability and easy maintenance.",
                image: "https://images.unsplash.com/photo-1615560965380-f00e572049a0?w=800&q=80"
            },
            {
                name: "1000 LPH FRP RO Water Plant",
                description: "The 1000 LPH FRP RO Water Plant is engineered for medium to large industrial operations requiring uninterrupted purified water supply. Built with durable Fiber Reinforced Plastic (FRP) vessels, the system offers excellent corrosion resistance and structural strength. It integrates multi-grade sand filtration, activated carbon filters, and advanced RO membranes to ensure efficient contaminant removal and long service life.",
                image: "https://images.unsplash.com/photo-1585421514738-01798e348b17?w=800&q=80"
            },
            {
                name: "Commercial RO Plant (500 LPH)",
                description: "The 500 LPH Commercial RO Plant is ideal for hospitals, hotels, educational institutions, offices, and residential complexes. Designed for compact installation and energy-efficient operation, the system eliminates excess salts, dissolved impurities, bacteria, and suspended particles to deliver safe and hygienic drinking water with minimal maintenance requirements.",
                image: "https://images.unsplash.com/photo-1518534241689-d1cfdf6be48b?w=800&q=80"
            },
            {
                name: "Mineral Water Plant",
                description: "Our Mineral Water Plant provides a complete solution for drinking water purification and packaging. The plant includes raw water treatment, reverse osmosis purification, UV sterilization, ozonation, and remineralization processes to ensure safe, balanced, and high-quality potable water. Designed for commercial bottling operations, it meets regulatory standards and ensures consistent production output.",
                image: "https://images.unsplash.com/photo-1564415315949-2708b73a3ff5?w=800&q=80"
            },
            {
                name: "FRP RO Water Treatment Plant",
                description: "The FRP RO Water Treatment Plant combines fiber-reinforced plastic construction with advanced membrane technology to deliver efficient and durable water purification. Its corrosion-resistant design makes it suitable for harsh industrial environments. The system is equipped with automated control panels and safety mechanisms to ensure reliable and long-term operation.",
                image: "https://images.unsplash.com/photo-1585421514738-01798e348b17?w=800&q=80"
            }
        ]
    }
    // You can add 'agriculture', 'education', and 'software' here later!
};

export const SectorPage = () =>
{
    const { sectorId } = useParams();
    const sectorData = SECTOR_DETAILS[sectorId];

    // 1. Handle cases where the sector doesn't exist yet
    if (!sectorData) {
        return (
            <div className="min-h-100 flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-950 px-6">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Sector Coming Soon</h1>
                <p className="text-gray-600 dark:text-gray-400 mb-8 text-center">
                    We are still compiling the detailed product list for the {sectorId} sector.
                </p>
                <Link to="/" className="text-[#fd7e14] hover:underline flex items-center gap-2">
                    <ArrowLeft className="w-4 h-4" /> Back to Home
                </Link>
            </div>
        );
    }

    // 2. Main Sector Page Render
    return (
        <div className="py-3 bg-gray-50 dark:bg-gray-950 min-h-screen transition-colors">
            <Container>
              

                {/* Page Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-16 md:mb-24 max-w-3xl"
                >
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6 capitalize tracking-tight">
                        {sectorData.title} <span className={sectorData.themeColor}>Products</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
                        {sectorData.subtitle}
                    </p>
                </motion.div>

                {/* Products Grid (Mobile Optimized) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8 md:gap-10">
                    {sectorData.products.map((product, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{ y: -5 }}
                            className="group flex flex-col rounded-2xl md:rounded-4xl overflow-hidden bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl transition-all duration-500"
                        >
                            {/* Image Container: 56 height on mobile, 64 on larger screens */}
                            <div className="relative h-56 sm:h-64 overflow-hidden bg-gray-100 dark:bg-gray-700 shrink-0">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </div>

                            {/* Text Content: Padding adjusted for mobile readability */}
                            <div className="p-6 sm:p-8 grow flex flex-col bg-white dark:bg-gray-800">
                                <h4 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-3 md:mb-4 group-hover:text-[#fd7e14] transition-colors">
                                    {product.name}
                                </h4>
                                <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base leading-relaxed">
                                    {product.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </div>
    );
};
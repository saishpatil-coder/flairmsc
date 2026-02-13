import { Sun, Leaf, GraduationCap, Code2 } from 'lucide-react';
import { Container } from '../ui/Container';
import { Heading } from '../ui/Heading';
import { SectorCard } from './SectorCard';

const SECTORS_DATA = [
    {
        icon: Sun,
        title: "Solar Energy",
        description: "Grid-connected power plants and community solar solutions for rural electrification.",
        accentColor: "bg-brand-solar dark:bg-orange-600",
    },
    {
        icon: Leaf,
        title: "Smart Agriculture",
        description: "Integrating IoT and sustainable tech to boost crop yields for our farmer members.",
        accentColor: "bg-brand-agri dark:bg-green-600",
    },
    {
        icon: GraduationCap,
        title: "Education",
        description: "Empowering communities with technical skills and co-operative management training.",
        accentColor: "bg-brand-edu dark:bg-blue-600",
    },
    {
        icon: Code2,
        title: "Software Solutions",
        description: "Building digital infrastructure for co-operative transparency and smart service centers.",
        accentColor: "bg-brand-soft dark:bg-slate-600",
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
                    Specialized Business Sectors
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
// src/components/landing/Leadership.jsx
import { Container } from '../ui/Container';
import { Heading } from '../ui/Heading';
import { StatItem } from './StatItem';

export const Leadership = () =>
{
    return (
        <section className="py-24 bg-white dark:bg-gray-950 transition-colors">
            <Container>
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                    <StatItem label="Authorized Capital" value="25" suffix="Cr" />
                    <StatItem label="States Covered" value="02" />
                    <StatItem label="Established" value="2014" />
                </div>

                <Heading
                    subtitle="Our management committee ensures professional governance and member-first policies."
                >
                    Leadership & Governance
                </Heading>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="relative group">
                        <div className="aspect-[4/5] bg-gray-100 dark:bg-gray-800 rounded-[2rem] overflow-hidden">
                            {/* Placeholder for Mr. Sagar Patil's photo */}
                            <div className="flex items-center justify-center h-full text-gray-400 italic">
                                President Photo
                            </div>
                        </div>
                        <div className="absolute -bottom-6 -right-6 bg-[#002366] p-8 rounded-2xl text-white shadow-xl">
                            <h4 className="text-xl font-bold">Mr. Sagar Patil</h4>
                            <p className="text-blue-200 text-sm">President, Flair MSC</p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <p className="text-lg text-gray-600 dark:text-gray-400 italic leading-relaxed">
                            "Our mission is to bridge the technological gap for our members in Maharashtra and Karnataka,
                            ensuring they have access to the best energy and agricultural innovations."
                        </p>
                        <div className="h-px bg-gray-100 dark:bg-gray-800" />
                        <div className="grid grid-cols-2 gap-4 text-sm font-medium text-brand-navy dark:text-blue-300">
                            <p>• Democratic Management</p>
                            <p>• Transparent Audits</p>
                            <p>• Education-First Policy</p>
                            <p>• Mutual Aid Focus</p>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
};
import { Hero } from "../landing/Hero";
import { LegalNotice } from "../landing/LegalNotice";
import { Sectors } from "../landing/Sectors";

export default function Home()
{
  return (
      <div className="min-h-screen bg-white dark:bg-gray-950">
        <main>
          <Hero />
          <LegalNotice />
          <Sectors />
          {/* We can add the 'Member Stats' or 'Founder's Section' next */}
        </main>
      </div>
  );
}
import Navbar from '@/components/Navbar';
import CustomCursor from '@/components/CustomCursor';
import ParticlesBackground from '@/components/ParticlesBackground';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Journey from '@/components/Journey';
import Certifications from '@/components/Certifications';
import Hobbies from '@/components/Hobbies';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { defaultPortfolioData } from '@/utils/defaults';

// This makes the page dynamically server-rendered
export const revalidate = 0;

async function getPortfolioData() {
  const rawApiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5050';
  const API_URL = rawApiUrl.endsWith('/') ? rawApiUrl.slice(0, -1) : rawApiUrl;
  
  try {
    const res = await fetch(`${API_URL}/api/portfolio`, {
      cache: 'no-store', // force dynamic fetching
      next: { revalidate: 0 }
    });

    if (!res.ok) {
      throw new Error('Failed to fetch from API');
    }

    return await res.json();
  } catch (error) {
    console.warn('Backend API offline or error. Falling back to local default portfolio data.');
    return defaultPortfolioData;
  }
}

export default async function Home() {
  const data = await getPortfolioData();

  return (
    <>
      {/* Floating Canvas Particles */}
      <ParticlesBackground />

      {/* Floating Cursor (Desktops only) */}
      <CustomCursor />

      {/* Floating Navigation Header */}
      <Navbar personal={data.personal} />

      {/* Page Sections */}
      <main className="w-full relative">
        <Hero personal={data.personal} hero={data.hero} />
        <About personal={data.personal} about={data.about} />
        <Skills skills={data.skills} />
        <Projects projects={data.projects} />
        <Journey journey={data.journey} />
        <Certifications certifications={data.certifications} achievements={data.achievements} />
        <Hobbies hobbies={data.hobbies} />
        <Contact personal={data.personal} />
      </main>

      {/* Footer Details */}
      <Footer personal={data.personal} />
    </>
  );
}

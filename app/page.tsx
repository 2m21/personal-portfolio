'use client'
import "./globals.css";
import Lenis from 'lenis';
import { useEffect } from 'react';
import { useTheme } from "./hooks/useTheme";
import Header from "./components/header";
import Hero from "./components/hero";
import ParallaxGallery from './components/parallaxGallery';
import AutoScrollBar from './components/autoScrollBar';
import Footer from './components/footer';
import Loader from './components/loader';
import ProjectSection from './components/projectSection';
import SectionTitle from './visual-components/sectionTitle';
import Toast from './visual-components/toast';

export default function Home() {
  
  const {onToggleDark, onToggleLight, isDarkTheme} = useTheme();

  useEffect(() => {
    const lenis = new Lenis();
    function raf(time: any) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    }, []);

  return (
    <>
      <main className="fill-background(--gray-300) w-full sm:items-start">
        <Loader/>
        <Header theme={isDarkTheme} toggleDark={onToggleDark} toggleLight={onToggleLight}/>
        <Hero theme={isDarkTheme}/>
        <AutoScrollBar theme={isDarkTheme}/>
        <SectionTitle id="projects" text={["Recent", "Projects"]}/>
        <ProjectSection theme={isDarkTheme}/>
        <ParallaxGallery/>
        <Toast title="No cookies today!" text="This site doesn't use cookies" icon="Cookie" theme={isDarkTheme}/>
        <Footer/>
      </main>
    </>
  );
}

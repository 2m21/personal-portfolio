'use client'
import Lenis from 'lenis';
import { useEffect } from 'react';
import Header from "./components/header";
import { useTheme } from "./hooks/useTheme";
import { projectData } from './data/projectData';
import Projects from "./components/projectList";
import Hero from "./components/hero";
import NewProjectToast from "./components/newProjectToast";
import ParallaxGallery from './components/parallaxGallery';
import AutoScrollBar from './components/autoScrollBar';
import Footer from './components/footer';
import Loader from './components/loader';
import TextScroll from './components/textScroll';
import AboutMe from './components/aboutMe';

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
        <ParallaxGallery theme={isDarkTheme}/>
        <AutoScrollBar theme={isDarkTheme}/>
        <Projects theme={isDarkTheme}/>
        <TextScroll value="Designed for +10 clients from all over the world, from Web Design & Development to Graphic Design, Animation, Packaging and much more..."/>
        <AboutMe theme={isDarkTheme}/>
        <NewProjectToast theme={isDarkTheme} img={projectData[0].img} name={projectData[0].name} description={projectData[0].description} info={projectData[0].info} data={projectData[0].data} filters={projectData[0].filters} shots={projectData[0].shots} programs={projectData[0].programs} shotsDescription={projectData[0].shotsDescription}/>
        <Footer/>
      </main>
    </>
  );
}

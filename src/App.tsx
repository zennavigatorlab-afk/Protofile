/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Experiments } from './components/Experiments';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { ZenCam } from './components/ZenCam';

export default function App() {
  return (
    <div className="min-h-screen bg-[#070708] text-[#F4F4F5]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[#F4F4F5] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#070708]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <ZenCam />
        <Projects />
        <About />
        <Skills />
        <Experiments />
        <Achievements />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

import React from 'react';
import Hero from './Hero';
import Course from './Course';
import Purpose from './Purpose';
import PopularLanguages from './PopularLanguages';
import ExtraSections from './ExtraSections';
import PopularTools from './PopularTools';
import About from './About';
import Contact from './Contact';
import FeatureCards from './FeatureCards';
const HomePage = () => {
  return (
    <>
      <Hero />
      <Course />
      <Purpose />
      <PopularLanguages />
      <PopularTools />
      <About/>
      <ExtraSections />
      <Contact/>

    </>
  );
};

export default HomePage;

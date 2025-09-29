import React from 'react';
import Hero from './Hero';
import MissionAndValues from './MissionAndValues';
import Projects from './Projects';
import JoinUs from './JoinUs';
import CTA from './CTA';
import WhyUs from './WhyUs';
import Team from './Team';
import Testimonials from './Testimonials';
import DownloadApp from './DownloadApp';

interface HomeProps {
    navigateTo: (page: string) => void;
}

const Home: React.FC<HomeProps> = ({ navigateTo }) => {
  return (
    <>
      <Hero navigateTo={navigateTo} />
      <MissionAndValues />
      <Projects />
      <WhyUs />
      <Team />
      <Testimonials />
      <JoinUs navigateTo={navigateTo} />
      <CTA navigateTo={navigateTo} />
      <DownloadApp />
    </>
  );
};

export default Home;
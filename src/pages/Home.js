import React from 'react';
import AboutMeSome from '../components/home/AboutMeSome';
import Header from '../components/home/Header';
import Projects from '../components/home/Projects';
import Skills from '../components/home/Skills';
import ServicePage from './ServicePage';

const Home = () => {
    return (
        <div>
            <Header/>
            <AboutMeSome/>
            <ServicePage/>
            <Projects/>
            <Skills/>
        </div>
    );
};

export default Home;
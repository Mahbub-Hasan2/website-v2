import React from 'react';
import AboutMeSome from '../components/home/AboutMeSome';
import Header from '../components/home/Header';
import Projects from '../components/home/Projects';
import ServicePage from './ServicePage';

const Home = () => {
    return (
        <div>
            <Header/>
            <AboutMeSome/>
            <ServicePage/>
            <Projects/>
        </div>
    );
};

export default Home;
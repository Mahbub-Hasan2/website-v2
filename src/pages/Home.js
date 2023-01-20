import React from 'react';
import AboutMeSome from '../components/home/AboutMeSome';
import Header from '../components/home/Header';
import Projects from '../components/home/Projects';

const Home = () => {
    return (
        <div>
            <Header/>
            <AboutMeSome/>
            <Projects/>
        </div>
    );
};

export default Home;
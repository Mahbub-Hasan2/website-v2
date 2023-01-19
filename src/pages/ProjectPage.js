import React from 'react';
import Projects from '../components/projects/Projects';
import Header from '../components/projects/Header';

const ProjectPage = () => {

    return (
        <div className='bg-gray-50 h-full'>
            <Header />

            <div className="container mx-auto p-2">
                <Projects />
            </div>
        </div>
    );
};

export default ProjectPage;
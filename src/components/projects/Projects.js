import React from 'react';
import Header from './Header';
import ProjectCard from './ProjectCard';

const Projects = () => {
    return (
        <div className='bg-gray-50 h-full'>
            <Header />

            <div className="container mx-auto p-2">
                <div className="grid 2xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 md:gap-5 gap-2  md:px-4">
                    <ProjectCard />
                    <ProjectCard />
                    <ProjectCard />
                    <ProjectCard />
                    <ProjectCard />
                    <ProjectCard />
                </div>
            </div>
        </div>
    );
};

export default Projects;
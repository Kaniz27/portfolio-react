import React from 'react';
import ProjectHero from './ProjectHero';
import ProjectCard from './ProjectCard';

const MainProject = () => {
    return (
        <div className='bg-black'>
            <div className='bg-gray-900 container mx-auto px-24'>
                <ProjectHero></ProjectHero>
                <ProjectCard></ProjectCard>
            </div>
        </div>
    );
};

export default MainProject;
import React from 'react';
import ProjectHero from './ProjectHero';
import ProjectCard from './ProjectCard';
import MainProjects from './MainProjects';

const MainProject = () => {
    return (
        <div className='bg-black'>
            <div className=' container mx-auto px-24'>
                <ProjectHero></ProjectHero>
                <div className='py-16'>
                    <MainProjects></MainProjects>
                </div>
                <ProjectCard></ProjectCard>
            </div>
        </div>
    );
};

export default MainProject;
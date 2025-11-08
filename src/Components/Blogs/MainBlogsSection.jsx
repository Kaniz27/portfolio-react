import React from 'react';
import BlogsHero from './BlogsHero';
import BlogSection from './BlogSection';

const MainBlogsSection = () => {
    return (
        <div className='bg-black'>
          <div className='mx-auto container '>
            <BlogsHero></BlogsHero></div>
            <BlogSection></BlogSection>  
        </div>
    );
};

export default MainBlogsSection;
import React from 'react';
import Hero from './Hero';
import WhatIDo from './WhatIDo';
import AboutSection from '../About/AboutSection';

import MainProject from '../Projects/MainProject';
import MainBlogsSection from '../Blogs/MainBlogsSection';
import MainContact from '../Contact/MainContact';



const Home = () => {
    return (
        <div>
           <Hero></Hero> 
          <WhatIDo></WhatIDo>
          <AboutSection></AboutSection>
         <MainProject></MainProject>
         <MainBlogsSection></MainBlogsSection>
         <MainContact></MainContact>
         
         
         
        </div>
    );
};

export default Home;
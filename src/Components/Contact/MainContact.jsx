import React from 'react';
import ContactHero from './ContactHero';
import ContactSection from './ContactSection';

const MainContact = () => {
    return (
        <div className='bg-black'>
            <div className='bg-gray-900 container mx-auto '>
                <ContactHero></ContactHero>
                <ContactSection></ContactSection>
            </div>
        </div>
    );
};

export default MainContact;
import React from 'react';
import Contact from '../components/contact/Contact';
import Header from '../components/contact/Header';

const ContactPage = () => {
    return (
        <div className='h-full py-10 bg-[#F4F7FD] grid content-center'>
            <Header />
            <div className=''>
                <div className="container mx-auto">
                    <Contact />
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
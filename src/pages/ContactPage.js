import React, { useEffect } from 'react';
import Contact from '../components/contact/Contact';
import Header from '../components/contact/Header';
import { useLocation } from 'react-router-dom';

const ContactPage = () => {

    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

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
import React from 'react';
import Header from '../components/services/Header';
import Services from '../components/services/Services';

const ServicePage = () => {
    return (
        <div className='bg-[#F4F7FD] h-full md:py-10 py-5 xl:px-20'>
            <div className="">
                <Header />
                <Services />
            </div>
        </div>
    );
};

export default ServicePage;
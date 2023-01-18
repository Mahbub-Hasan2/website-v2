import React from 'react';
import Navigation from '../components/shared/Navigation';

const Layout = ({ children }) => {
    return (
        <div className=''>
            <Navigation />
            <div className='md:overflow-auto overflow-hidden'>
                {children}
            </div>
        </div>
    );
};

export default Layout;
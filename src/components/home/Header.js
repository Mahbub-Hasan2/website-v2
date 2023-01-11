import React from 'react';

const Header = () => {
    return (
        <div className="bg-gray-100">
            <div className='container mx-auto'>
                <div class="grid grid-cols-2 gap-4">
                    <div className='py-20 md:col-span-1 col-span-2 grid content-center'>
                        <h3 className='text-2xl font-semibold font-poppins'>Hello, I'm</h3>
                        <h1 className='text-4xl font-extrabold font-poppins'>Munir Uddin Mahbub</h1>
                        <h5 className="text-lg font-poppins font-semibold">Full MERN-Stack Web Developer</h5>
                        <p className="">
                            Web Design & Development is my passion, I get deeper to understand client's need & problems. My mission is to satisfy every client and become myself a pro developer to learn new updates every day. You'll get lifetime support in any situation, I Premise that, You'll get Fanatical Support and Absolutely Positively On-time Delivery.
                        </p>
                    </div>
                    {/* <!-- ... --> */}
                    <div className='md:col-span-1 col-span-2 md:order-none order-first grid content-center'>
                        sd
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Header;
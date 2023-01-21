import React from 'react';
import Video from '../home/Video';
import Service from './Service';

const Services = () => {
    return (
        <div className='container mx-auto py-14'>
            <div className="grid grid-cols-2 md:gap-5 gap-2 content-center">
                <div className="lg:col-span-1 col-span-2 grid content-center">
                    <div className="grid grid-cols-4 md:gap-5 gap-2">
                        <div className="lg:col-span-2 col-span-4">
                            <Service />
                        </div>
                        <div className="lg:col-span-2 col-span-4">
                            <Service />
                        </div>
                        <div className="lg:col-span-2 col-span-4">
                            <Service />
                        </div>
                        <div className="lg:col-span-2 col-span-4">
                            <Service />
                        </div>
                    </div>
                </div>
                <div className="md:col-span-1 col-span-4 grid content-center">
                    {/* <iframe class="w-full aspect-video ..." src="https://www.youtube.com/embed/S4HYwsBRpRs"></iframe> */}
                <Video/>
                </div>
            </div>
        </div>
    );
};

export default Services;
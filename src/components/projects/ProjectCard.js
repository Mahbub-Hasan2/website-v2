import React from 'react';
import { BsGithub } from "react-icons/bs";
import { HiOutlineExternalLink } from "react-icons/hi";
import { Link } from 'react-router-dom';

const ProjectCard = () => {
    return (
        <div className='group border rounded-lg p-3 bg-white shadow-sm relative'>
            <div className="h-48 overflow-hidden">
                <img className='h-auto w-full rounded' src="https://developerjillur.me/wp-content/webp-express/webp-images/uploads/2020/02/icecrimefactory-small-min.jpg.webp" alt="" />

            </div>
            <div className="grid grid-cols-8 py-2 content-center">
                <div className="col-span-1 grid content-center">
                    <img className='rounded-full h-8 w-8' src="https://avatars.githubusercontent.com/u/67515174?v=4" alt="" />
                </div>
                <div className="col-span-7 grid content-center">
                    <h3 className="text-base text-gray-700 font-semibold font-inter">website_v2</h3>
                    <p className="text-sm text-gray-600 font-inter">mahbubdev1.vercel.app</p>
                </div>
            </div>
            <div className="overflow-x-hidden container-snap h-20 py-2">
                <button className='px-3 py-1 mx-1 mb-2 truncate border rounded-full text-sm font-inter bg-gray-50 text-primary'>Html</button>
                <button className='px-3 py-1 mx-1 mb-2 truncate border rounded-full text-sm font-inter bg-gray-50 text-primary'>CSS</button>
                <button className='px-3 py-1 mx-1 mb-2 truncate border rounded-full text-sm font-inter bg-gray-50 text-primary'>JavaScript</button>
                <button className='px-3 py-1 mx-1 mb-2 truncate border rounded-full text-sm font-inter bg-gray-50 text-primary'>React Js</button>
                <button className='px-3 py-1 mx-1 mb-2 truncate border rounded-full text-sm font-inter bg-gray-50 text-primary'>React Js</button>
                <button className='px-3 py-1 mx-1 mb-2 truncate border rounded-full text-sm font-inter bg-gray-50 text-primary'>React Js</button>
                <button className='px-3 py-1 mx-1 mb-2 truncate border rounded-full text-sm font-inter bg-gray-50 text-primary'>React Js</button>
                <button className='px-3 py-1 mx-1 mb-2 truncate border rounded-full text-sm font-inter bg-gray-50 text-primary'>React Js</button>
                <button className='px-3 py-1 mx-1 mb-2 truncate border rounded-full text-sm font-inter bg-gray-50 text-primary'>React Js</button>
                <button className='px-3 py-1 mx-1 mb-2 truncate border rounded-full text-sm font-inter bg-gray-50 text-primary'>React Js</button>
                <button className='px-3 py-1 mx-1 mb-2 truncate border rounded-full text-sm font-inter bg-gray-50 text-primary'>React Js</button>
                <button className='px-3 py-1 mx-1 mb-2 truncate border rounded-full text-sm font-inter bg-gray-50 text-primary'>React Js</button>
            </div>
            <div className="p-2">
                <p className='text-sm font-inter text-gray-500'>
                    Custom E-Commerce store having Cart and Checkout feature.
                </p>
            </div>
            <div className="absolute top-14 -right-2 opacity-100 group-hover:opacity-100 sm:opacity-0 transition duration-500 ease-in-out">
                <div className=''>
                    <Link className='' title="GitHub" href="/" target="_blank" rel="noopener noreferrer">
                        <BsGithub className="hover:text-primary  border-r text-4xl bg-white p-1 rounded-full" />
                    </Link>
                    <br />
                    <Link className='text-xl' title="Preview" href="/" target="_blank" rel="noopener noreferrer">
                        <HiOutlineExternalLink className="hover:text-primary border-r text-4xl bg-white p-1 rounded-full" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;
import React from 'react';
import { BsCalendar3, BsFillChatLeftTextFill } from "react-icons/bs";

const Blogs = () => {
    return (
        <div className="-mx-4 flex flex-wrap">
            <div className="w-full px-4 md:w-1/2 lg:w-1/3">
                <div className="mx-auto mb-10 max-w-[370px]">
                    <div className="mb-8 overflow-hidden rounded">
                        <img
                            src="https://cdn.tailgrids.com/2.0/image/application/images/blogs/blog-01/image-01.jpg"
                            alt="image blog"
                            className="w-full"
                        />
                    </div>
                    <div>
                        <span
                            className="mb-3 inline-block text-sm font-bold font-inter text-primary"
                        >
                            Graphic Design
                        </span>
                        <h3>
                            <a
                                href="javascript:void(0)"
                                className="text-dark hover:text-primary mb-4 inline-block text-xl font-poppins font-semibold sm:text-2xl lg:text-xl xl:text-2xl"
                            >
                                Meet AutoManage, the best AI management tools
                            </a>
                        </h3>
                        <div className="flex text-gray-400 gap-6">
                            <p className="flex text-sm">
                                <BsCalendar3 className='h-full' />
                                <span className='ml-2 font-semibold'>26 Feb 2023</span>
                            </p>
                            <p className="flex text-sm">
                                <BsFillChatLeftTextFill className='h-full' />
                                <span className='ml-2 font-semibold'>05</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-full px-4 md:w-1/2 lg:w-1/3">
                <div className="mx-auto mb-10 max-w-[370px]">
                    <div className="mb-8 overflow-hidden rounded">
                        <img
                            src="https://cdn.tailgrids.com/2.0/image/application/images/blogs/blog-01/image-02.jpg"
                            alt="image a"
                            className="w-full"
                        />
                    </div>
                    <div>
                        <span
                            className="mb-3 inline-block text-sm font-bold font-inter text-primary"
                        >
                            Graphic Design
                        </span>
                        <h3>
                            <a
                                href="javascript:void(0)"
                                className="text-dark hover:text-primary mb-4 inline-block text-xl font-poppins font-semibold sm:text-2xl lg:text-xl xl:text-2xl"
                            >
                                Meet AutoManage, the best AI management tools
                            </a>
                        </h3>
                        <div className="flex text-gray-400 gap-6">
                            <p className="flex text-sm">
                                <BsCalendar3 className='h-full' />
                                <span className='ml-2 font-semibold'>26 Feb 2023</span>
                            </p>
                            <p className="flex text-sm">
                                <BsFillChatLeftTextFill className='h-full' />
                                <span className='ml-2 font-semibold'>05</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-full px-4 md:w-1/2 lg:w-1/3">
                <div className="mx-auto mb-10 max-w-[370px]">
                    <div className="mb-8 overflow-hidden rounded">
                        <img
                            src="https://cdn.tailgrids.com/2.0/image/application/images/blogs/blog-01/image-03.jpg"
                            alt="image s"
                            className="w-full"
                        />
                    </div>
                    <div>
                        <span
                            className="mb-3 inline-block text-sm font-bold font-inter text-primary"
                        >
                            Graphic Design
                        </span>
                        <h3>
                            <a
                                href="javascript:void(0)"
                                className="text-dark hover:text-primary mb-4 inline-block text-xl font-poppins font-semibold sm:text-2xl lg:text-xl xl:text-2xl"
                            >
                                Meet AutoManage, the best AI management tools
                            </a>
                        </h3>
                        <div className="flex text-gray-400 gap-6">
                            <p className="flex text-sm">
                                <BsCalendar3 className='h-full' />
                                <span className='ml-2 font-semibold'>26 Feb 2023</span>
                            </p>
                            <p className="flex text-sm">
                                <BsFillChatLeftTextFill className='h-full' />
                                <span className='ml-2 font-semibold'>05</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Blogs;
import React from 'react';
import Blogs from '../components/blog/Blogs';

const BlogsPage = () => {
    return (
        <div>
            <section className="pt-20 pb-10 lg:pt-[120px] lg:pb-20">
                <div className="container mx-auto">
                    <div className="-mx-4 flex flex-wrap justify-center md:mb-5">
                        <div className="w-full px-4">
                            <div className="grid grid-cols-10 pb-5 mb-5 gap-3">
                                <div className="lg:col-span-5 col-span-10 px-4">
                                    <span className="text-primary mb-2 block text-lg font-bold font-inter">
                                        Latest Blogs
                                    </span>
                                    <h2
                                        className="text-dark mb-4 text-2xl font-bold font-poppins sm:text-4xl md:text-[40px]"
                                    >
                                        Recent Blog Articles
                                    </h2>
                                    <p className="font-inter text-gray-500 font- text-base">
                                        There are many variations of passages of Lorem Ipsum available <br className='hidden sm:block' />  but
                                        the majority have suffered alteration in some form.
                                    </p>
                                </div>
                                <div className="hidden lg:block lg:col-span-5 col-span-10 px-4">
                                    -
                                </div>
                            </div>
                        </div>
                    </div>
                    <Blogs />
                </div>
            </section>

        </div>
    );
};

export default BlogsPage;
import React from 'react';

const skillsLogoData = [
    {
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/1200px-React-icon.svg.png",
        name: "React Js",
        exp: ""
    },
    {
        img: "https://g.foolcdn.com/art/companylogos/square/mdb.png",
        name: "React Js",
        exp: ""
    },
    {
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Node.js_logo.svg/1200px-Node.js_logo.svg.png",
        name: "React Js",
        exp: ""
    }, {
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/1200px-React-icon.svg.png",
        name: "React Js",
        exp: ""
    },
    {
        img: "https://g.foolcdn.com/art/companylogos/square/mdb.png",
        name: "React Js",
        exp: ""
    },
    {
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Node.js_logo.svg/1200px-Node.js_logo.svg.png",
        name: "React Js",
        exp: ""
    }, {
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/1200px-React-icon.svg.png",
        name: "React Js",
        exp: ""
    },
    {
        img: "https://g.foolcdn.com/art/companylogos/square/mdb.png",
        name: "React Js",
        exp: ""
    },
    {
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Node.js_logo.svg/1200px-Node.js_logo.svg.png",
        name: "React Js",
        exp: ""
    }, {
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/1200px-React-icon.svg.png",
        name: "React Js",
        exp: ""
    },
    {
        img: "https://g.foolcdn.com/art/companylogos/square/mdb.png",
        name: "React Js",
        exp: ""
    },
    {
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Node.js_logo.svg/1200px-Node.js_logo.svg.png",
        name: "React Js",
        exp: ""
    }, {
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/1200px-React-icon.svg.png",
        name: "React Js",
        exp: ""
    },
    {
        img: "https://g.foolcdn.com/art/companylogos/square/mdb.png",
        name: "React Js",
        exp: ""
    },
    {
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Node.js_logo.svg/1200px-Node.js_logo.svg.png",
        name: "React Js",
        exp: ""
    },
]

const Skills = () => {


    return (
        <div className='py-24 py'>
            <div className='container mx-auto pb-5'>
                <div className="text-center">
                    <h3 className='text-xl font-extrabold text-gray-500 uppercase font-poppins'>Skills</h3>
                    <h2 className="text-3xl font-extrabold text-primary uppercase font-poppins">My some Skills</h2>
                    <div className="flex justify-center rounded-full">
                        <hr className='w-48 h-2 rounded-full bg-[#BCD3FA]' />
                    </div>
                </div>
            </div>
            <div className="container mx-auto px-20 ">
                <div className="py-10">
                    <div className="columns-3 md:columns-3 lg:columns-10 gap-3">
                        {skillsLogoData.map((item, i) => (
                            <div className="mb-4 text-center ">
                                <img className='object-contain' src={item.img} alt="" />
                                <p className='font-poppins text-xs pt-1 font-semibold text-gray-600'>{item.name}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

        </div>
    );
};

export default Skills;
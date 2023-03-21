import React from 'react';
import { FaFacebookF, FaLinkedinIn, FaDev, FaTelegramPlane, FaDiscord } from "react-icons/fa";
import { SiMedium } from "react-icons/si";
import { BsTwitter, BsInstagram, BsGithub, BsYoutube, BsStackOverflow, BsWhatsapp } from "react-icons/bs";
import skype from "../../assets/images/skype.jpeg";

const SocialLinks = () => {
    return (
        <div className="overflow-x-hidden container-snap">
            <a href="https://www.linkedin.com/in/mahbubdev1" target="_blank" rel="noopener noreferrer">
                <button className="p-2 m-2 bg-[#0864C0] rounded-full shadow-lg">
                    <FaLinkedinIn className='text-xl text-white' />
                </button>
            </a>

            <a href="https://web.facebook.com/MunirUddinMahbub" target="_blank" rel="noopener noreferrer">        <button className="p-2 m-2 bg-[#0C86EE] rounded-full shadow-lg">
                <FaFacebookF className='text-xl text-white' />
            </button>
            </a>
            <a href="https://twitter.com/mahbubdev1" target="_blank" rel="noopener noreferrer">
                <button className="p-2 m-2 bg-[#1C9AEF] rounded-full shadow-lg">
                    <BsTwitter className='text-xl text-white' />
                </button>
            </a>
            <a href="https://www.instagram.com/mahbubdev1" target="_blank" rel="noopener noreferrer">
                <button className="p-2 m-2 bg-instagram rounded-full shadow-lg">
                    <BsInstagram className='text-xl text-white' />
                </button>
            </a>
            <a href="https://github.com/mahbub-hasan2" target="_blank" rel="noopener noreferrer">
                <button className="p-2 m-2 bg-white rounded-full shadow-lg">
                    <BsGithub className='text-xl' />
                </button>
            </a>
            <a href="https://www.youtube.com/@mahbubdev" target="_blank" rel="noopener noreferrer">
                <button className="p-2 m-2 bg-white rounded-full shadow-lg">
                    <BsYoutube className='text-xl text-[#FF0000]' />
                </button>
            </a>
            <a href="https://stackoverflow.com/users/21193104/munir-uddin-mahbub" target="_blank" rel="noopener noreferrer">
                <button className="p-2 m-2 bg-white rounded-full shadow-lg">
                    <BsStackOverflow className='text-xl text-[#F27009]' />
                </button>
            </a>
            <a href="https://mahbub1.medium.com" target="_blank" rel="noopener noreferrer">
                <button className="p-2 m-2 bg-white rounded-full shadow-lg">
                    <SiMedium className='text-xl' />
                </button>
            </a>
            <a href="https://dev.to/mahbubdev1" target="_blank" rel="noopener noreferrer">
                <button className="p-2 m-2 bg-white rounded-full shadow-lg">
                    <FaDev className='text-xl' />
                </button>
            </a>
            <a href="https://t.me/mahbubdev3" target="_blank" rel="noopener noreferrer">
                <button className="p-2 m-2 bg-[#32A8E2] rounded-full shadow-lg">
                    <FaTelegramPlane className='text-xl text-white' />
                </button>
            </a>
            <a href="https://discordapp.com/users/mahbub#5865" target="_blank" rel="noopener noreferrer">
                <button className="p-2 m-2 bg-[#5865F2] rounded-full shadow-lg">
                    <FaDiscord className='text-xl text-white' />
                </button>
            </a>
            <a href="https://wa.me/+8801708761211" target="_blank" rel="noopener noreferrer">
                <button className="p-2 m-2 bg-[#50CA5D] rounded-full shadow-lg">
                    <BsWhatsapp className='text-xl text-white' />
                </button>
            </a>
            <a href="https://join.skype.com/invite/yQE2pc8VZngt" target="_blank" rel="noopener noreferrer">
                <button className="p-2 m-2 bg-white rounded-full shadow-lg">
                    <img className='w-[20px] ' src={skype} alt="" />
                </button>
            </a>
        </div>
    );
};

export default SocialLinks;
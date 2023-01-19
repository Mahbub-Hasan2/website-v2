import React from 'react';
import ContactForm from './ContactForm';
import { IoCall } from "react-icons/io5";
import { IoMdMail } from "react-icons/io";
import { MdLocationOn } from "react-icons/md";
import { FaFacebookF, FaLinkedinIn, FaDev, FaTelegramPlane, FaDiscord } from "react-icons/fa";
import { SiMedium } from "react-icons/si";
import { BsTwitter, BsInstagram, BsGithub, BsYoutube, BsStackOverflow, BsWhatsapp } from "react-icons/bs";
import skype from "../../assets/images/skype.jpeg"

const Contact = () => {
  return (
    <div className='px-2'>
      <div className="grid grid-cols-10 md:px-16 md:gap-20 gap-5">

        <div className="md:col-span-5 col-span-10 grid content-center">
          <h3 className="text-4xl text-gray-700 font-extrabold font-poppins">Get In Touch</h3>
          <p className="text-base text-gray-600 font-poppins py-2 font-medium">
            I'd love to hear from you. Whether you have a question or just want to say hi, feel free to drop a message. I'll try my best to get back to you!
          </p>
          <div className="py-5">
            <div className="flex gap-3 mb-2 text-gray-600 hover:text-primary cursor-pointer">
              <p className="grid content-center">
                <MdLocationOn className='text-xl' />
              </p>
              <p className='text-base font-inter '>Sylhet, Bangladesh</p>
            </div>
            <div className="flex gap-3 mb-2 text-gray-600 hover:text-primary cursor-pointer">
              <p className="grid content-center">
                <IoCall className='text-xl' />
              </p>
              <p className='text-base font-inter '>+8801966945992</p>
            </div>
            <div className="flex gap-3 text-gray-600 hover:text-primary cursor-pointer">
              <p className="grid content-center">
                <IoMdMail className='text-xl' />
              </p>
              <p className='text-base font-inter '>mahbubdev1@gmail.com</p>
            </div>
          </div>
          <div className="overflow-x-hidden container-snap sm:w-96">
            <button className="p-2 m-2 bg-[#0864C0] rounded-full shadow-lg">
              <a href="http://" target="_blank" rel="noopener noreferrer"><FaLinkedinIn className='text-xl text-white' /></a>
            </button>
            <button className="p-2 m-2 bg-[#0C86EE] rounded-full shadow-lg">
              <a href="http://" target="_blank" rel="noopener noreferrer"><FaFacebookF className='text-xl text-white' /></a>
            </button>
            <button className="p-2 m-2 bg-[#1C9AEF] rounded-full shadow-lg">
              <a href="http://" target="_blank" rel="noopener noreferrer"><BsTwitter className='text-xl text-white' /></a>
            </button>
            <button className="p-2 m-2 bg-instagram rounded-full shadow-lg">
              <a href="http://" target="_blank" rel="noopener noreferrer"><BsInstagram className='text-xl text-white' /></a>
            </button>
            <button className="p-2 m-2 bg-white rounded-full shadow-lg">
              <a href="http://" target="_blank" rel="noopener noreferrer"><BsGithub className='text-xl' /></a>
            </button>
            <button className="p-2 m-2 bg-white rounded-full shadow-lg">
              <a href="http://" target="_blank" rel="noopener noreferrer"><BsYoutube className='text-xl text-[#FF0000]' /></a>
            </button>
            <button className="p-2 m-2 bg-white rounded-full shadow-lg">
              <a href="http://" target="_blank" rel="noopener noreferrer"><BsStackOverflow className='text-xl text-[#F27009]' /></a>
            </button>
            <button className="p-2 m-2 bg-white rounded-full shadow-lg">
              <a href="http://" target="_blank" rel="noopener noreferrer"><SiMedium className='text-xl' /></a>
            </button>
            <button className="p-2 m-2 bg-white rounded-full shadow-lg">
              <a href="http://" target="_blank" rel="noopener noreferrer"><FaDev className='text-xl' /></a>
            </button>
            <button className="p-2 m-2 bg-[#32A8E2] rounded-full shadow-lg">
              <a href="http://" target="_blank" rel="noopener noreferrer"><FaTelegramPlane className='text-xl text-white' /></a>
            </button>
            <button className="p-2 m-2 bg-[#5865F2] rounded-full shadow-lg">
              <a href="http://" target="_blank" rel="noopener noreferrer"><FaDiscord className='text-xl text-white' /></a>
            </button>
            <button className="p-2 m-2 bg-[#50CA5D] rounded-full shadow-lg">
              <a href="http://" target="_blank" rel="noopener noreferrer"><BsWhatsapp className='text-xl text-white' /></a>
            </button>
            <button className="p-2 m-2 bg-white rounded-full shadow-lg">
              <a href="http://" target="_blank" rel="noopener noreferrer"><img className='w-[20px] ' src={skype} alt="" /></a>
            </button>
          </div>
        </div>

        <div className="md:col-span-5 col-span-10 md:grid ">
          <div className="bg-white  w-auto border p-5 rounded-xl shadow-xl">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
import ContactForm from './ContactForm.jsx';
import { IoCall } from "react-icons/io5";
import { IoMdMail } from "react-icons/io";
import { MdLocationOn } from "react-icons/md";
import { profile } from '../data/site.js';
import SocialLinks from './SocialLinks.jsx';

const Contact = () => {
  return (
    <div>
      <div className="grid grid-cols-10 md:gap-16 gap-5">

        <div className="md:col-span-5 col-span-10 grid content-center">
          <h1 className="text-xl sm:text-2xl md:text-3xl text-gray-900 font-bold font-poppins">Get in touch</h1>
          <div className="py-4">
            <div className="flex gap-3 text-gray-600 hover:text-primary">
              <p className="grid content-center">
                <MdLocationOn className='text-xl' aria-hidden="true" />
              </p>
              <p className='text-sm font-inter '>
                Lives in {profile.location}
                <span className="block text-xs">From {profile.hometown}</span>
              </p>
            </div>
            <div className="flex gap-3 text-gray-600 hover:text-primary">
              <p className="grid content-center">
                <IoCall className='text-xl' aria-hidden="true" />
              </p>
              <p className='text-sm font-inter '>
                <a className="block py-1.5" href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
              </p>
            </div>
            <div className="flex gap-3 text-gray-600 hover:text-primary">
              <p className="grid content-center">
                <IoMdMail className='text-xl' aria-hidden="true" />
              </p>
              <p className='text-sm font-inter '>
                <a className="block py-1.5" href="mailto:mahbubdev1@gmail.com" target="_blank" rel="noopener noreferrer">mahbubdev1@gmail.com</a>
              </p>
            </div>
          </div>
          
          <div className="w-auto sm:w-96">
            <SocialLinks />
          </div>
        </div>

        <div className="md:col-span-5 col-span-10 md:grid ">
          <div className="bg-white  w-auto border p-4 sm:p-5 rounded-xl shadow-lg">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
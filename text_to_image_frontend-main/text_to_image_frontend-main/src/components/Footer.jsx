import React from 'react';
import ImaginoLogo from '../assets/ImaginoLogo.png'; // ✅ Import your logo
import { assets } from '../assets/assets'; // ✅ Import other assets like social icons

const Footer = () => {
  return (
   <div className="flex flex-wrap items-center justify-between gap-4 
py-4 mt-20 px-4 rounded-t-2xl bg-gradient-to-r from-orange-50 via-pink-50 to-purple-50 
border-t border-orange-200 shadow-md">
  <img src={ImaginoLogo} alt="Imagino Logo" width={140} className='object-contain' />
  <p className='text-sm text-gray-600 flex-1 text-center max-sm:hidden'>
    © Arnav Gupta | All rights reserved.
  </p>
  <div className='flex gap-3 ml-auto'>
    <img src={assets.facebook_icon} alt="Facebook" width={30} className='cursor-pointer hover:opacity-75' />
    <img src={assets.twitter_icon} alt="Twitter" width={30} className='cursor-pointer hover:opacity-75' />
    <img src={assets.instagram_icon} alt="Instagram" width={30} className='cursor-pointer hover:opacity-75' />
  </div>
</div>

  );
};

export default Footer;

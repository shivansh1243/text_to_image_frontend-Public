import React, { useContext } from 'react';
import { assets } from '../assets/assets';
import { delay, motion } from 'framer-motion'; // corrected import
import { useNavigate } from 'react-router-dom'; // added missing import
import { AppContext } from '../context/AppContext'; // ✅ make sure path is correct

const Header = () => {
  const { user, setShowLogin } = useContext(AppContext);
  const navigate = useNavigate();

  const onClickHandler = () => {
    if (user) {
      navigate('/result');
    } else {
      setShowLogin(true);
    }
  };

  return (
    <motion.div
      className="flex flex-col justify-center items-center text-center my-20"
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      {/* Tagline Badge */}
      <motion.div
        className="text-stone-500 inline-flex gap-2 bg-white px-6 py-1 rounded-full border border-neutral-500"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        <p>Best Text To Image Generator</p>
        <img src={assets.star_icon} alt="star" />
      </motion.div>

      {/* Hero Heading */}
      <motion.h1 className="text-4xl sm:text-7xl mt-10 max-w-[300px] sm:max-w-[590px]">
        Imagine it.{' '}
        <span className="bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500 text-transparent bg-clip-text font-bold">
          Describe
        </span>{' '}
        it. See it.
      </motion.h1>

      {/* Subheading */}
      <motion.p
        className="text-center max-w-xl mx-auto mt-5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        Whether it's a dream, a story, or a spark of inspiration — bring it to
        life with just your words.
      </motion.p>

      {/* CTA Button */}
      <motion.button
        onClick={onClickHandler}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          default: { duration: 0.5 },
          opacity: { delay: 0.8, duration: 1 },
        }}
        className="sm:text-lg text-white bg-black w-auto mt-8 px-12 py-2.5 flex items-center gap-2 rounded-full hover:scale-105 transition-all duration-300"
      >
        Craft My Image
        <img className="h-6" src={assets.star_group} alt="sparkle" />
      </motion.button>

      {/* Sample Images */}
      <div className="flex gap-4 mt-10 flex-wrap justify-center">
        {Array.from({ length: 6 }).map((_, index) => (
          <img
            src={index % 2 === 0 ? assets.sample_img_1 : assets.sample_img_2}
            alt={`sample-${index}`}
            key={index}
            width={70}
            className="rounded shadow hover:scale-105 transition-all duration-300 cursor-pointer max-sm:w-10"
          />
        ))}
      </div>

      <p className="mt-2 text-neutral-600">Generated images from Imagino</p>
    </motion.div>
  );
};

export default Header;

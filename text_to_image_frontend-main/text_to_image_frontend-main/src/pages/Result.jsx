import React, { useContext, useState } from 'react';
import { assets } from '../assets/assets';
import { motion } from "motion/react"
import { AppContext } from '../context/AppContext';

const Result = () => {
  const [image, setImage] = useState(assets.sample_img_1);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [loading,setLoading]=useState(false)
  const [input,setInput]=useState('')

  const{generateImage}=useContext(AppContext)
  
  const onSubmitHandler=async(e)=>{
      e.preventDefault()
      setLoading(true)

      if(input){
        const image=await generateImage(input)
        if(image){
          setIsImageLoaded(true)
          setImage(image)
        }
      }
      setLoading(false)
  }

  return (
    <motion.form 
     initial={{opacity:0.2,y:100}}
     transition={{duration:1}}
     whileInView={{opacity:1,y:0}}
      viewport={{once:true}}
    onSubmit={onSubmitHandler} className='flex flex-col min-h-[90vh] justify-center items-center px-4'>
      {/* Image Preview */}
      <div>
        <div className='relative'>
          <img src={image} alt="Generated" className='max-w-sm rounded shadow-lg' />
        <span
  className={`absolute bottom-0 left-0 h-1 bg-blue-500 transition-all duration-[10s] ${loading ? 'w-full' : 'w-0'}`}
/>

        </div>
        <p className={!loading ? 'hidden' :  ''}>Loading...</p>
      </div>

      {/* Input Box & Button - show only when not loaded */}
      {!isImageLoaded && (
        <div className='flex w-full max-w-xl bg-neutral-900 text-white text-sm p-1 mt-10 rounded-full shadow-md'>
          <input
          onChange={e=>setInput(e.target.value)}value={input}
            type="text"
            placeholder='Describe what you want to generate'
            className='flex-1 bg-transparent outline-none px-6 py-3 text-white placeholder:text-gray-400'
          />
          <button
            type='submit'
            className='bg-gradient-to-r from-gray-700 via-gray-800 to-black px-6 sm:px-10 py-3 text-sm rounded-full hover:opacity-90 transition-all duration-300'
          >
            Generate
          </button>
        </div>
      )}

     {isImageLoaded && (
  <div className='flex gap-2 flex-wrap justify-center text-white text-sm p-0.5 mt-10 rounded-full'>
    <p onClick={()=>{setIsImageLoaded(false)}}
      className='bg-transparent border border-zinc-900 text-black px-8 py-3 rounded-full cursor-pointer'
    >
      Generate Another
    </p>

    <a
      href={image}
      download="generated-image.png"
      className='bg-zinc-900 px-10 py-3 rounded-full cursor-pointer'
    >
      Download
    </a>
  </div>
)}

    </motion.form>
  );
};

export default Result;

import React from 'react'
import { assets } from '../assets/assets'
import { ArrowRight, Calendar, ClockIcon } from 'lucide-react'
import IMG from '../assets/backgroundImage.png'
import { useNavigate } from 'react-router-dom'


const HeroSection = () => {
    const navigate = useNavigate()
    return (
        <div style={{backgroundImage:`url(${IMG})`}} className='flex flex-col items-start justify-center gap-4 lg:px-36
     px-6 md:px-16 bg-clip-border bg-cover h-screen'>
            <img src={assets.marvelLogo} className='max-h-11 lg:h-22 mt-20' alt="" />
            <h1 className='text-5xl md:text-[70px] md:leading-18
         font-semibold max-w-110'>Guadians <br /> of tha Galaxy</h1>
            <div className="flex items-center gap-4 text-gray-300">
                <span>Action | Adventure | Sci-Fi</span>
                <div className="flex items-center gap-1">
                    <Calendar className='w-4.5 h-4.5' />2018
                </div>
                <div className="flex items-center gap-1">
                    <ClockIcon className='w-4.5 h-4.5' />2h 8m
                </div>
            </div>
          <p className="max-w-md text-gray-300">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta ratione veritatis nisi perferendis. Nulla hic dolor, ratione necessitatibus architecto quisquam natus tempora saepe!</p>
          <button className='flex items-center gap-1 px-6 py-3 text-sm bg-primary hover:bg-primary-dull transition rounded-full font-medium cursor-pointer'>
            <ArrowRight className='w-5 h-5'/>
            Explore Movies
          </button>
        </div>
    )
}

export default HeroSection
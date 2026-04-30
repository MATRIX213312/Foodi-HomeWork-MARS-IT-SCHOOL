import React from 'react'
import Logo from '../assets/Logo (2).png'
import FaceBook from '../assets/facebook.png'
import Instagram from '../assets/insta.webp'
import Twitter from '../assets/twitter.png'
import Youtube from '../assets/youtube.webp'

const Footer = () => {
  return (
    <div>
      <footer className='flex justify-around items-center mb-[70px]'>
        <section>
          <img className='mb-[40px]' src={Logo} alt="" />
          <p className='text-[#555555] text-[24px] font-[500]'>Savor the artistry where
            <br /> every dish is a culinary
            <br />masterpiece</p>
        </section>
        <ul className='flex flex-col gap-[20px]'>
          <li><a href="#" className='text-[#000000] text-[26px] font-[600]'>Useful links</a></li>
          <li><a href="#" className='text-[#555555] text-[24px] font-[500]'>About us</a></li>
          <li><a href="#" className='text-[#555555] text-[24px] font-[500]'>Events</a></li>
          <li><a href="#" className='text-[#555555] text-[24px] font-[500]'>Blogs</a></li>
          <li><a href="#" className='text-[#555555] text-[24px] font-[500]'>FAQ</a></li>
        </ul>
        <ul className='flex flex-col gap-[20px]'>
          <li><a href="#" className='text-[#000000] text-[26px] font-[600]'>Main Menu</a></li>
          <li><a href="#" className='text-[#555555] text-[24px] font-[500]'>Home</a></li>
          <li><a href="#" className='text-[#555555] text-[24px] font-[500]'>Offers</a></li>
          <li><a href="#" className='text-[#555555] text-[24px] font-[500]'>Menus</a></li>
          <li><a href="#" className='text-[#555555] text-[24px] font-[500]'>Reservation</a></li>
        </ul>
        <ul className='flex flex-col gap-[20px]'>
          <li><a href="#" className='text-[#000000] text-[26px] font-[600]'>Contact Us</a></li>
          <li><a href="#" className='text-[#555555] text-[24px] font-[500]'>example@email.com</a></li>
          <li><a href="#" className='text-[#555555] text-[24px] font-[500]'>+64 958 248 966</a></li>
          <li><a href="#" className='text-[#555555] text-[24px] font-[500]'>Social media</a></li>
        </ul>
      </footer>
      <section className='flex items-center gap-[30px] relative top-[50px] left-[145px]'>
        <img className='w-[50px]' src={FaceBook} alt="" />
        <img className='w-[50px]' src={Instagram} alt="" />
        <img className='w-[50px]' src={Twitter} alt="" />
        <img className='w-[50px]' src={Youtube} alt="" />
      </section>
      <p className='text-[#555555] text-[22px] font-[500] text-center mb-[100px]'>Copyright 2026 Muhammad | All rights reserved</p>
    </div>
  )
}

export default Footer
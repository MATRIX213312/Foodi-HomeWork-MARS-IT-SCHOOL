import React from 'react'
import Logo from '../assets/Logo (2).png'
import Search from '../assets/search-icon.png'
import Phone from '../assets/phone.png'
import Elipse from '../assets/Ellipse 6.png'
import Polygon from '../assets/Polygon 1.png'
import Person from '../assets/Intersect.png'

const Header = () => {
  return (
    <div>
      <header className='h-[80px] mt-[30px]'>
        <nav className='flex justify-around items-center'>
          <img className='w-[100px]' src={Logo} alt="" />
          <ul className='flex gap-[40px]'>
            <li><a className='text-[#272727] text-[20px] duration-[0.3s] font-[500] hover:text-[#39DB4A]' href="#">Home</a></li>
            <li><a className='text-[#272727] text-[20px] duration-[0.3s] font-[500] hover:text-[#39DB4A]' href="#">Menu</a></li>
            <li><a className='text-[#272727] text-[20px] duration-[0.3s] font-[500] hover:text-[#39DB4A]' href="#">Services</a></li>
            <li><a className='text-[#272727] text-[20px] duration-[0.3s] font-[500] hover:text-[#39DB4A]' href="#">Offers</a></li>
          </ul>
          <div className='flex justify-center items-center gap-[40px]'>
            <img className='w-[32px] cursor-pointer' src={Search} alt="" />
            <button className='bg-[#39DB4A] w-[179px] h-[60px] rounded-[40px] flex justify-center items-center gap-[15px] cursor-pointer'>
              <img src={Phone} alt="" />
              <p className='text-[#FFFFFF] text-[20px] font-[500]'>Contact</p>
            </button>
          </div>
        </nav>
        <div className='flex justify-around items-center'>
          <div className='flex flex-col gap-[40px]'>
            <h2 className='text-[#000000] text-[62px] font-[700]'>Dive into Delights
              <br />Of Delectable <span className='text-[#39DB4A]'>Food</span></h2>
            <p className='text-[26px] text-[#4A4A4A] font-[450]'>Where Each Plate Weaves a Story of Culinary
              <br /> Mastery and Passionate Craftsmanship</p>
            <div className='flex justify-center items-center gap-[30px]'>
              <button className='bg-[#39DB4A] w-[229px] h-[80px] rounded-[40px] text-[26px] text-[#FFFFFF] font-[600] cursor-pointer'>Order Now</button>
              <button className='flex justify-center items-center'>
                <p className='text-[#4D4D4D] text-[26px] font-[600] cursor-pointer'>Watch Video</p>
                <div className='flex justify-center items-center cursor-pointer'>
                  <img className='relative top-[20px]' src={Elipse} alt="" />
                  <img className='relative left-[-90px]' src={Polygon} alt="" />
                </div>
              </button>
            </div>
          </div>
          <div>
            <img src={Person} alt="" />
          </div>
        </div>
      </header>
    </div>
  )
}

export default Header
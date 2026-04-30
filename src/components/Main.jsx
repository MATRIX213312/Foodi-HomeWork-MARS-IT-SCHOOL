import React from 'react'
import Rectangle from '../assets/Rectangle 29.png'
import Burger from '../assets/burger.png'
import Fast from '../assets/break-fast.png'
import Dessert from '../assets/dessert.png'
import Browse from '../assets/browse.png'
import Rectangle2 from '../assets/Rectangle 11.png'
import Salad from '../assets/Fattoush salad.png'
import Star from '../assets/star.png'
import Salad2 from '../assets/Vegetable salad.png'
import Salad3 from '../assets/Egg salad.png'
import Chef from '../assets/chef.png'
import Partners from '../assets/partners.png'
import Rectangle3 from '../assets/Rectangle 42.png'
import saladIcon from '../assets/fi-rr-salad.png'
import Basket from '../assets/fi-rr-shopping-cart-check.png'
import Time from '../assets/fi-rr-time-fast.png'
import Gift from '../assets/fi-rr-gift.png'

const Main = () => {
  return (
    <div className='mt-[1000px]'>
      <main>
        <p className='text-center text-[#FF6868] text-[20px] font-[700] uppercase mb-[20px]'>Customer Favorites</p>
        <h1 className='text-center text-[#000000] text-[60px] font-[700] mb-[50px]'>Popular Categories</h1>
        <div className='flex justify-center items-center'>
          <div className='flex flex-col items-center justify-center'>
            <img src={Rectangle} alt="" />
            <img className='relative top-[-320px]' src={Burger} alt="" />
          </div>
          <div className='flex flex-col items-center justify-center'>
            <img src={Rectangle} alt="" />
            <img className='relative top-[-320px]' src={Fast} alt="" />
          </div>
          <div className='flex flex-col items-center justify-center'>
            <img src={Rectangle} alt="" />
            <img className='relative top-[-320px]' src={Dessert} alt="" />
          </div>
          <div className='flex flex-col items-center justify-center'>
            <img src={Rectangle} alt="" />
            <img className='relative top-[-320px]' src={Browse} alt="" />
          </div>
        </div>
        <div className='ml-[215px]'>
          <p className='text-[#FF6868] text-[20px] font-[700] uppercase mb-[20px]'>Special Dishes</p>
          <h2 className='text-[#000000] text-[60px] font-[700] mb-[50px]'>Standout Dishes
            <br />From Our Menu</h2>
          <div className='flex ml-[-50px]'>
            <div>
              <div className='relative'>
                <img src={Rectangle2} alt="" />
                <div className='relative top-[-520px] left-[120px]'>
                  <img className='mb-[20px]' src={Salad} alt="" />
                  <div>
                    <h2 className='text-[#000000] text-[30px] font-[600] mb-[10px]'>Fattoush salad</h2>
                    <p className='text-[#555555] text-[22px] font-[600] mb-[10px]'>Description of the item</p>
                  </div>
                  <div className='flex items-center gap-[150px]'>
                    <p className='text-[#000000] text-[30px] font-[600]'><span className='text-[#FF6868] text-[24px] font-[600]'>$</span>24.00</p>
                    <div className='flex items-center gap-[10px]'>
                      <img src={Star} alt="" />
                      <p className='text-[#454545] text-[24px] font-[600]'>4.9</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className='relative'>
                <img src={Rectangle2} alt="" />
                <div className='relative top-[-520px] left-[120px]'>
                  <img className='mb-[20px]' src={Salad2} alt="" />
                  <div>
                    <h2 className='text-[#000000] text-[30px] font-[600] mb-[10px]'>Vegetable salad</h2>
                    <p className='text-[#555555] text-[22px] font-[600] mb-[10px]'>Description of the item</p>
                  </div>
                  <div className='flex items-center gap-[150px]'>
                    <p className='text-[#000000] text-[30px] font-[600]'><span className='text-[#FF6868] text-[24px] font-[600]'>$</span>26.00</p>
                    <div className='flex items-center gap-[10px]'>
                      <img src={Star} alt="" />
                      <p className='text-[#454545] text-[24px] font-[600]'>4.6</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className='relative'>
                <img src={Rectangle2} alt="" />
                <div className='relative top-[-520px] left-[120px]'>
                  <img className='mb-[20px]' src={Salad3} alt="" />
                  <div>
                    <h2 className='text-[#000000] text-[30px] font-[600] mb-[10px]'>Egg vegi salad</h2>
                    <p className='text-[#555555] text-[22px] font-[600] mb-[10px]'>Description of the item</p>
                  </div>
                  <div className='flex items-center gap-[150px]'>
                    <p className='text-[#000000] text-[30px] font-[600]'><span className='text-[#FF6868] text-[24px] font-[600]'>$</span>23.00</p>
                    <div className='flex items-center gap-[10px]'>
                      <img src={Star} alt="" />
                      <p className='text-[#454545] text-[24px] font-[600]'>4.5</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='flex justify-center gap-[150px] items-center mt-[-350px]'>
          <div>
            <img src={Chef} alt="" />
          </div>
          <div>
            <p className='uppercase text-[#FF6868] text-[20px] font-[700] mb-[30px]'>Testimonials</p>
            <h2 className='text-[#000000] text-[60px] font-[700] mb-[20px]'>What Our Customers
              <br />Say About Us</h2>
            <p className='text-[#555555] text-[20px] font-[500] mb-[50px]'>“I had the pleasure of dining at Foodi last night, and
              <br />I'm still raving about the experience! The attention to
              <br /> detail in presentation and service was impeccable”</p>
            <div className='flex items-center'>
              <img src={Partners} alt="" />
              <div>
                <h2 className='text-[#000000] text-[26px] font-[600]'>Customer Feedback</h2>
                <div className='flex gap-[5px] font-[600] items-center'>
                  <img src={Star} alt="" />
                  <p>4.9</p>
                  <p className='font-[500] text-[20px] text-[#807E7E]'>(18.6k Reviews)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <section className='flex justify-around items-center mt-[50px]'>
          <div>
            <p className='text-[#FF6868] text-[20px] font-[700] uppercase mb-[25px]'>Our Story & Services</p>
            <h2 className='text-[#000000] text-[60px] font-[700] mb-[20px]'>Our Culinary Journey
              <br /> And Services</h2>
            <p className='text-[#555555] text-[20px] mb-[40px]'>Rooted in passion, we curate unforgettable dining
              <br />experiences and offer exceptional services,
              <br /> blending culinary artistry with warm hospitality.</p>
            <button className='bg-[#39DB4A] w-[150px] h-[50px] rounded-[40px] text-[#FFFFFF] text-[20px] cursor-pointer'>Explore</button>
          </div>
          <div className='flex'>
            <div className='flex flex-col items-center justify-center'>
              <div className='flex flex-col gap-[15px]'>
                <img src={Rectangle3} alt="" />
                <div className='relative top-[-300px]'>
                  <img className='m-auto' src={saladIcon} alt="" />
                  <h2 className='text-[#5FE26C] text-[24px] font-[700] text-center'>Catering</h2>
                  <p className='text-[#90BD95] text-[16px] font-[550] text-center'>Delight your guests
                    <br /> with our flavors and
                    <br /> presentation</p>
                </div>
              </div>
              <div className='flex flex-col gap-[15px] mt-[-230px]'>
                <img src={Rectangle3} alt="" />
                <div className='relative top-[-300px]'>
                  <img className='m-auto' src={Basket} alt="" />
                  <h2 className='text-[#5FE26C] text-[24px] font-[700] text-center'>Online Ordering</h2>
                  <p className='text-[#90BD95] text-[16px] font-[550] text-center'>Explore menu & order
                    <br /> with ease using our
                    <br />Online Ordering </p>
                </div>
              </div>
            </div>
            <div className='flex flex-col items-center justify-center'>
              <div className='flex flex-col gap-[15px]'>
                <img src={Rectangle3} alt="" />
                <div className='relative top-[-300px]'>
                  <img className='m-auto' src={Time} alt="" />
                  <h2 className='text-[#5FE26C] text-[24px] font-[700] text-center'>Fast delivery</h2>
                  <p className='text-[#90BD95] text-[16px] font-[550] text-center'>Delight your guests
                    <br /> with our flavors and
                    <br /> presentation</p>
                </div>
              </div>
              <div className='flex flex-col gap-[15px] mt-[-230px]'>
                <img src={Rectangle3} alt="" />
                <div className='relative top-[-300px]'>
                  <img className='m-auto' src={Gift} alt="" />
                  <h2 className='text-[#5FE26C] text-[24px] font-[700] text-center'>Online Ordering</h2>
                  <p className='text-[#90BD95] text-[16px] font-[550] text-center'>Explore menu & order
                    <br /> with ease using our
                    <br />Online Ordering </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Main
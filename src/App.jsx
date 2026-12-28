import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {


  return (
    <>
    {/* <div className="rainbow-border w-[300px] h-[300px]">
  <p className="text-white text-center mt-5">
    Rainbow Card
  </p>
</div> */}
      <h1 className="text-blue-400 text-center pt-10 ">All the cards are here.</h1>
      {/* ROW-1 */}
      <div className='flex justify-center gap-20 mt-10'>

        {/* CARD-1 */}
        <div className='rainbow-border border-4 w-[300px] h-[300px] overflow-hidden'>
          <div className='flex w-full h-[220px] items-center justify-center '>
            <img src="https://images.pexels.com/photos/35291222/pexels-photo-35291222.jpeg"
              alt="pic-1"
              className='flex w-20 h-20 object-cover'
            />
          </div>
          <div>
            <h1 className='flex text-[#00A3FF] justify-center'>Card-1</h1>
            <p className='flex text-[#00A3FF] justify-center text-sm'>This is America box.</p>
          </div>
        </div>

        {/* CARD-2 */}
        <div className='box rainbow-border border-4 w-[300px] h-[300px] overflow-hidden'>
          <div className='flex w-full h-[220px] items-center justify-center '>
            <img src="https://images.pexels.com/photos/13832305/pexels-photo-13832305.jpeg"
              alt="pic-1"
              className='flex w-20 h-20 object-cover'
            />
          </div>
          <div>
            <h1 className='flex text-[#39FF14] justify-center'>Card-2</h1>
            <p className='flex text-[#39FF14] justify-center text-sm'>This is India box.</p>
          </div>

        </div>

        {/* CARD-3 */}
        <div className='box rainbow-border border-4 w-[300px] h-[300px] overflow-hidden'>
          <div className='flex w-full h-[220px] items-center justify-center '>
            <img src="https://images.pexels.com/photos/11384083/pexels-photo-11384083.jpeg"
              alt="pic-1"
              className='flex w-20 h-20 object-cover'
            />
          </div>
          <div>
            <h1 className='flex text-[#FF1493] justify-center'>Card-3</h1>
            <p className='flex text-[#FF1493] justify-center text-sm'>This is Thailand box.</p>
          </div>

        </div>
      </div>


      {/*   ROW-2 */}
      <div className='flex justify-center gap-20 mt-10'>
        {/* CARD-4 */}
        <div className='box rainbow-border border-4 w-[300px] h-[300px] overflow-hidden'>
          <div className='flex w-full h-[220px] items-center justify-center '>
            <img src="https://images.pexels.com/photos/23914729/pexels-photo-23914729.jpeg"
              alt="pic-1"
              className='flex w-20 h-20 object-cover'
            />
          </div>
          <div>
            <h1 className='flex text-[#FF8C00] justify-center'>Card-4</h1>
            <p className='flex text-[#FF8C00] justify-center text-sm'>This is China box.</p>
          </div>

        </div>
        {/* CARD-5 */}
        <div className='box rainbow-border border-4 w-[300px] h-[300px] overflow-hidden'>
          <div className='flex w-full h-[220px] items-center justify-center '>
            <img src="https://images.pexels.com/photos/18163161/pexels-photo-18163161.jpeg"
              alt="pic-1"
              className='flex w-20 h-20 object-cover'
            />
          </div>
          <div>
            <h1 className='flex text-[#A855F7] justify-center'>Card-5</h1>
            <p className='flex text-[#A855F7] justify-center text-sm'>This is Australia box.</p>
          </div>

        </div>
        {/* CARD-6 */}
        <div className='box rainbow-border border-4 w-[300px] h-[300px] overflow-hidden'>
          <div className='flex w-full h-[220px] items-center justify-center '>
            <img src="https://images.pexels.com/photos/10177712/pexels-photo-10177712.jpeg"
              alt="pic-1"
              className='flex w-20 h-20 object-cover'
            />
          </div>
          <div>
            <h1 className='flex text-[#00FFFF] justify-center'>Card-6</h1>
            <p className='flex text-[#00FFFF] justify-center text-sm'>This is Russia box.</p>
          </div>

        </div>
      </div>

      {/* ROW-3 */}
      <div className='flex justify-center gap-20 mt-10'>
        {/* CARD-7 */}
        <div className='box rainbow-border border-4 w-[300px] h-[300px] overflow-hidden'>
          <div className='flex w-full h-[220px] items-center justify-center '>
            <img src="https://images.pexels.com/photos/2366307/pexels-photo-2366307.jpeg"
              alt="pic-1"
              className='flex w-20 h-20 object-cover'
            />
          </div>
          <div>
            <h1 className='flex text-[#FFD700] justify-center'>Card-7</h1>
            <p className='flex text-[#FFD700] justify-center text-sm'>This is Japan box.</p>
          </div>

        </div>
        {/* CARD-8 */}
        <div className='box rainbow-border border-4 w-[300px] h-[300px] overflow-hidden'>
          <div className='flex w-full h-[220px] items-center justify-center '>
            <img src="https://images.pexels.com/photos/13009490/pexels-photo-13009490.jpeg"
              alt="pic-1"
              className='flex w-20 h-20 object-cover'
            />
          </div>
          <div>
            <h1 className='flex text-[#FF4D4D] justify-center'>Card-8</h1>
            <p className='flex text-[#FF4D4D] justify-center text-sm'>This is Germany box.</p>
          </div>

        </div>
        {/* CARD-9 */}
        <div className='box rainbow-border border-4 w-[300px] h-[300px] overflow-hidden'>
          <div className='flex w-full h-[220px] items-center justify-center '>
            <img src="https://images.pexels.com/photos/27622255/pexels-photo-27622255.jpeg"
              alt="pic-1"
              className='flex w-20 h-20 object-cover'
            />
          </div>
          <div>
            <h1 className='flex text-[#00FA9A] justify-center'>Card-9</h1>
            <p className='flex text-[#00FA9A] justify-center text-sm'>This is Africa box.</p>
          </div>

        </div>
      </div>

      {/* ROW-4 */}
      <div className='flex justify-center gap-20 mt-10'>
        {/* CARD-10 */}
        <div className='box rainbow-border border-4 w-[300px] h-[300px] overflow-hidden'>
          <div className='flex w-full h-[220px] items-center justify-center '>
            <img src="https://images.pexels.com/photos/10595144/pexels-photo-10595144.jpeg"
              alt="pic-1"
              className='flex w-20 h-20 object-cover'
            />
          </div>
          <h1 className='flex text-[#C084FC] justify-center'>Card-10</h1>
          <p className='flex text-[#C084FC] justify-center text-sm'>This is Italy box.</p>
        </div>
        {/* CARD-11 */}
        <div className='box rainbow-border border-4 w-[300px] h-[300px] overflow-hidden'>
          <div className='flex w-full h-[220px] items-center justify-center '>
            <img src="https://images.pexels.com/photos/32410197/pexels-photo-32410197.png"
              alt="pic-1"
              className='flex w-20 h-20 object-cover'
            />
          </div>
          <h1 className='flex text-[#40E0D0] justify-center'>Card-11</h1>
          <p className='flex text-[#40E0D0] justify-center text-sm'>This is UAE box.</p>
        </div>
        {/* CARD-12 */}
        <div className='box rainbow-border border-4 w-[300px] h-[300px] overflow-hidden'>
          <div className='flex w-full h-[220px] items-center justify-center '>
            <img src="https://images.pexels.com/photos/22922031/pexels-photo-22922031.png"
              alt="pic-1"
              className='flex w-20 h-20 object-cover'
            />
          </div>
          <h1 className='flex text-[#FF69B4] justify-center'>Card-12</h1>
          <p className='flex text-[#FF69B4] justify-center text-sm'>This is Spain box.</p>
        </div>
      </div>
    </>
  )
}

export default App

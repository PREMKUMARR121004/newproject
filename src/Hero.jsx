import React from 'react'

function Hero() {
  return (
    <div className="bg-blue-200 min-h-[400px] w-full">

      <section className="max-w-6xl mx-auto flex flex-col md:flex-row items-center min-h-[400px] px-3">

        {/* Text Section */}
        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left p-3 md:-translate-x-6">

          <p className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            Discover The Best <br />
            Product Online
          </p>

          <p className="mt-4 text-sm sm:text-base max-w-lg">
            Shop the latest trends and top-quality products at unbeatable prices.
          </p>

          <button className="bg-blue-700 text-white px-2 py-2 rounded-full mt-6 self-center transition duration-300 hover:bg-blue-800">
            Shop Now
          </button>

        </div>

        {/* Image Section */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end md:translate-x-10">

          <img
            className="w-72 sm:w-80 md:w-105 max-w-full object-contain"
            src="./src/assets/ChatGPT Image Aug 16, 2026, 06_11_59 PM.png"
            alt="Products"
          />

        </div>

      </section>

    </div>
  )
}

export default Hero
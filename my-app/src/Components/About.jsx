import { memo } from "react";

const About = () => {
  return (
    <div id="about" className="pt-[90px]">

      <h2 className="text-3xl font-semibold text-center bg-[#061F3E] text-white py-3">
        ABOUT US
      </h2>

      {/* HERO */}
     <section className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] text-center ">
        <img
          src="./image20.png"
          alt="image20"
          className="w-full h-full object-cover"  />
        <div className="absolute inset-0 bg-white/60"></div>

        <div className="absolute inset-0 flex flex-col items-center justify-center  text-center px-6">

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-[#2C4D60] font-serif">
            Building Excellence for Over a Decade
          </h2>

          <p className=" sm:text-lg md:text-xl leading-relaxed max-w-2xl  font-serif ">
            We are more than just a construction company; we are
            builders of dreams, architects of innovation, and creators of
            lasting impressions. With a rich legacy spanning 10 years,
            we have established ourselves as a trusted name in the
            construction industry.
          </p>

          <button className="mt-6 bg-[#1C4D74] px-6 py-3 rounded-lg text-white font-semibold text-lg sm:text-xl font-serif  ">
            View More
          </button>

        </div>
      </section>

      {/* OUR PROMISE */}
      <section>
  <h2 className="text-3xl font-semibold text-center bg-[#061F3E] text-white py-3 mt-5">
    OUR PROMISE
  </h2>

  <div className="relative">
    <img
      src="./image21.png"
      alt="image21"
      className="absolute inset-0 w-full h-full object-cover"/>
      
    <div className="absolute inset-0 bg-white/70"></div>

    <div className="relative px-6 py-20 grid place-items-center">

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-40 text-black">

        
        <div className="w-64 h-[370px] border rounded-lg overflow-hidden shadow-md bg-white lg:mt-56 mx-auto">
          <img
            src="./image22.png"
            alt="image22"
            className="w-full h-48 object-cover"
          />
          <div className="text-center">
            <h2 className="bg-[#DEF1FF] text-xl font-semibold font-serif p-2 mb-3">
              Quality
            </h2>
            <p className="text-[16px] font-serif leading-relaxed text-gray-700">
              We never compromise on quality. <br />
              Our work speaks for itself, <br />
              showcasing the highest standards in craftsmanship.
            </p>
          </div>
        </div>

      
        <div className="grid gap-10 lg:gap-20 ">
          <div className="w-64 h-[370px] border rounded-lg overflow-hidden shadow-md bg-white">
            <img
              src="./image23.png"
              alt="image23"
              className="w-full h-48 object-cover"
            />
            <div className="text-center">
              <h2 className="bg-[#DEF1FF] text-xl font-semibold font-serif p-2 mb-2">
                Safety
              </h2>
              <p className="text-[16px] font-serif leading-relaxed text-gray-700">
                We never compromise on quality. <br />
                Our work speaks for itself, <br />
                showcasing the highest standards in craftsmanship.
              </p>
            </div>
          </div>

          <div className="w-64 h-[370px] border rounded-lg overflow-hidden shadow-md bg-white">
            <img
              src="./image24.png"
              alt="image24"
              className="w-full h-48 object-cover"
            />
            <div className="text-center">
              <h2 className="bg-[#DEF1FF] text-xl font-semibold font-serif p-2 mb-3">
                Innovation
              </h2>
              <p className="text-[16px] font-serif leading-relaxed text-gray-700">
                We embrace innovation and <br />
                constantly seek better, more <br />
                efficient ways to build.
              </p>
            </div>
          </div>
        </div>

        <div className="w-64 h-[376px] border rounded-lg overflow-hidden shadow-md bg-white lg:mt-56 mx-auto">
          <img
            src="./image25.png"
            alt="image25"
            className="w-full h-48 object-cover"
          />
          <div className="text-center">
            <h2 className="bg-[#DEF1FF] text-xl font-semibold font-serif p-2 mb-1">
              Customer-Centric <br /> Approach
            </h2>
            <p className="text-[16px] font-serif leading-relaxed text-gray-700">
              Our clients are at the heart of <br />
              everything we do. We listen, <br />
              collaborate, and deliver on promises.
            </p>
          </div>
        </div>

      </div>

    </div>
  </div>
</section>



      {/* OUR TEAM */}
       <section>
      <h2 className="text-3xl font-semibold text-center bg-[#061F3E] text-white py-3 mt-5  ">
        OUR TEAM  </h2>
       <div className="relative  min-h-[700px] md-h-[830px] w-full overflow-hidden pb-3">

  <div className="absolute inset-0 bg-[#004D59]"></div>
  <div
    className="absolute inset-0 bg-white"
    style={{
      clipPath: "polygon(0 0, 52% 0, 0 100%)"
    }}></div>


  <div className="relative  flex flex-col items-center pt-12">

    
    <div className="flex flex-col md:flex-row items-center gap-10 md:gap-72  mb-16">

    
      <div className="relative">
        <img
          src="./image26.png"
          alt="image26"
          className="w-96 rounded-2xl shadow-xl"
        />
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 md:left-20 md:translate-x-0 px-8 py-3 bg-[#004D59] text-white rounded-xl text-center">
  <h2 className="text-xl font-bold">Andrew J</h2>
  <p className="text-lg">Managing Director</p>
</div>

      </div>

     
      <div className="relative">
        <img
          src="./image26.png"
          alt="image26"
          className="w-96 rounded-2xl shadow-xl"
        />
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 md:left-20 md:translate-x-0 px-8 py-3 bg-[#004D59] text-white rounded-xl text-center">
  <h2 className="text-xl font-bold">Andrew J</h2>
  <p className="text-lg">Managing Director</p>
</div>

      </div>

    </div>

    
   <div className="text-center text-white px-6 max-w-5xl mx-auto space-y-6">

  <p className="text-lg md:text-2xl leading-relaxed">
    Wish you success in your journey toward finding your perfect property.
    Whether you’re looking for your dream home, a solid investment,
    or a space to grow your business,
  </p>

  <h2 className="text-2xl md:text-3xl font-bold">
    We are here to support you every step of the way.
  </h2>

  <p className="text-lg md:text-2xl font-serif leading-relaxed opacity-90">
    Your trust is our greatest asset, and we are committed to delivering
    excellence in service, transparency, and the expertise needed to help
    you make the best decisions. We look forward to being part of your
    real estate journey!
  </p>

</div>


  </div>
</div>

    </section>


    </div>
  );
};

export default memo(About);

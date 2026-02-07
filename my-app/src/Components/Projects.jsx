import { memo } from "react";

const Projects = () => {
  return (
    <div>

      {/* HERO */}
      <section id="projects" className="pt-[70px]">
        <h2 className="text-3xl font-semibold text-center bg-[#061F3E] text-white py-3 mt-5">
          PROJECTS
        </h2>

        <div className="relative">
          <img
            src="/image27.png"
            alt="hero"
            className="w-full h-[300px] sm:h-[380px] md:h-[450px] object-cover"
          />

          <div className="absolute inset-0 bg-black/60"></div>

          <div className="absolute inset-0 flex items-center justify-center text-center px-4">
            <p className="text-xl sm:text-3xl md:text-5xl text-white leading-relaxed max-w-3xl">
              "Your satisfaction drives us;
              <br />
              we build relationships as we build structures."
            </p>
          </div>
        </div>
      </section>

      {/* CURRENT PROJECTS */}
        <section>
  <h2 className="text-3xl font-semibold text-center bg-[#061F3E] text-white py-3 mt-5">
    OUR CURRENT PROJECTS
  </h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 p-8 max-w-7xl mx-auto">

    <div className="w-full max-w-[288px] mx-auto bg-white rounded-xl overflow-hidden text-center">
      <img 
        src="./image28.png" 
        alt="image28" 
        className="w-full h-52 object-cover"
      />
      <div className="p-4 space-y-3">
        <button className="text-[#2C4D60] border px-4 py-2 rounded-lg w-full">
          Book Your Flat
        </button>
        <p className="font-semibold">
          Achuthapuram, <br />
          CBM Compound <br />
          VSKP
        </p>
      </div>
    </div>

    <div className="w-full max-w-[288px] mx-auto bg-white rounded-xl overflow-hidden text-center">
      <img 
        src="./image29.png" 
        alt="image29" 
        className="w-full h-52 object-cover"
      />
      <div className="p-4 space-y-3">
        <button className="text-[#2C4D60] border px-4 py-2 rounded-lg w-full">
          Book Your Individual House
        </button>
        <p className="font-semibold">
          Anandapuram, <br />
          Gambhiram <br />
          VSKP
        </p>
      </div>
    </div>

    <div className="w-full max-w-[288px] mx-auto bg-white rounded-xl overflow-hidden text-center">
      <img 
        src="./image30.png" 
        alt="image30" 
        className="w-full h-52 object-cover"
      />
      <div className="p-4 space-y-3">
        <button className="text-[#2C4D60] border px-4 py-2 rounded-lg w-full">
          Book Your Villas
        </button>
        <p className="font-semibold">
          Srikakulam, <br />
          NTPC <br />
          VSKP
        </p>
      </div>
    </div>

    <div className="w-full max-w-[288px] mx-auto bg-white rounded-xl overflow-hidden text-center">
      <img 
        src="./image31.png"  
        alt="image31" 
        className="w-full h-52 object-cover"
      />
      <div className="p-4 space-y-3">
        <button className="border px-4 py-2 rounded-lg w-full text-[#2C4D60]">
          Book Your Gated Community
        </button>
        <p className="font-semibold">
          Gopalapatnam, <br />
          Simhachalam <br />
          VSKP
        </p>
      </div>
    </div>

  </div>
</section>
   

   {/* //Our journey */}

  <section className="bg-pink-50 py-12 px-6">

  <div className="max-w-6xl mx-auto text-center space-y-10">

    <div>
      <h2 className="text-3xl font-semibold text-[#043154] underline underline-offset-4 decoration-4 mb-4">
        Our Journey
      </h2>
      <p className="text-lg text-gray-700 leading-relaxed">
        Our journey began a decade ago with a vision to redefine construction practices and set new benchmarks for quality, efficiency,
        <br />
        and sustainability. Over the years, we have evolved, adapted, and grown, always striving to exceed expectations
      </p>
    </div>

    <div>
      <h2 className="text-3xl font-semibold text-[#043154] underline underline-offset-4 decoration-4 mb-4">
        Our Expertise
      </h2>
      <p className="text-lg text-gray-700 leading-relaxed">
        Nithish Infracon specializes in taking on a wide spectrum of construction projects. Whether it's residential, commercial, industrial,
        <br />
        or infrastructure development, we have the expertise, resources, and commitment to deliver excellence. Our team of seasoned
        <br />
        professionals brings a wealth of knowledge and experience to every project, ensuring precision and perfection in every detail.
      </p>
    </div>

    <div>
      <h2 className="text-3xl font-semibold text-[#043154] underline underline-offset-4 decoration-4 mb-4">
        What Sets Us Apart
      </h2>
      <p className="text-lg text-gray-700 leading-relaxed">
        At Nithish Infracon, we believe that what sets us apart is our unwavering commitment to quality, safety, and customer <br />
        satisfaction. We understand that every project is a partnership, and we work closely with our clients to bring their visions to life. <br />
        Our dedication to using cutting-edge technology and sustainable construction practices not only ensures the longevity of our <br />
        structures but also minimizes our environmental footprint. </p>
    </div>

    <div>
      <h2 className="text-3xl font-semibold text-[#043154] underline underline-offset-4 decoration-4 mb-4">
        Our Promise </h2>

      <div className="text-lg text-gray-700 space-y-2">
        <p>. <span className="font-semibold">Quality:</span> We never compromise on quality. Our work speaks for itself, showcasing the highest standards in craftsmanship.</p>
        <p>. <span className="font-semibold">Safety:</span> Safety is paramount. We are committed to creating a secure work environment for our team and stakeholders.</p>
        <p>. <span className="font-semibold">Customer-Centric Approach:</span> Our clients are at the heart of everything we do. We listen, collaborate, and deliver on promises.</p>
        <p>. <span className="font-semibold">Innovation</span> We embrace innovation and constantly seek better, more efficicent ways to build</p>
      </div>
    </div>

    <div>
      <h2 className="text-3xl font-semibold text-[#043154] underline underline-offset-4 decoration-4 mb-4">
        Our Future
      </h2>
      <p className="text-lg text-gray-700 leading-relaxed">
        As we move forward, our commitment to excellence remains steadfast. We look to the future with optimism and determination,
        <br />
        ready to take on new challenges and continue building a better world.
      </p>
    </div>

    <div className="mt-6">
      <h2 className="text-3xl font-bold text-[#043154] leading-relaxed">
       Join us on our journey to build the future, one project at a time. <br />
Thank you for considering Nithish Infracon Pvt Ltd for  your  <br />construction needs.
      </h2>
    </div>

  </div>

       </section>
  
  
   
      <section>
        <h2 className="text-3xl font-semibold text-center bg-[#061F3E] text-white py-3 mt-5">
          OUR UPCOMING PROJECTS
        </h2>

        <div className="relative mt-10 mb-10">

          <img
            src="/image32.png"
            alt=""
            className="w-full h-[400px] md:h-[550px] object-cover"
          />

          <img
            src="/image33.png"
            alt=""
            className="absolute w-[70%] sm:w-[60%] md:w-[450px] top-6 sm:top-10 left-1/2 md:left-20 -translate-x-1/2 md:translate-x-0 shadow-lg"
          />

          <img
            src="/image34.png"
            alt=""
            className="absolute w-[70%] sm:w-[60%] md:w-[450px] bottom-6 sm:bottom-10 left-1/2 md:right-20 md:left-auto -translate-x-1/2 md:translate-x-0 shadow-lg"
          />

        </div>
      </section>

    </div>
  );
};

export default memo(Projects);

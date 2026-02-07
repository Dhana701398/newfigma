import { memo } from "react";

const Career = () => {
  return (
    <div>

      {/* WE ARE HIRING */}
      <section id="career" className="pt-[70px]">
        <h2 className="text-3xl font-semibold text-center bg-[#061F3E] text-white py-3 mt-5">
          WE ARE HIRING
        </h2>

        <div className="flex flex-col md:flex-row items-center justify-center gap-10 px-6 md:px-20 py-10">
          <div className="w-full flex justify-center">
            <img
              src="/image35.jpeg"
              alt="hiring"
              className="w-[280px] sm:w-[400px] md:w-[550px]"
            />
          </div>

          <div className="w-full text-center md:text-left font-serif">
            <p className="text-2xl sm:text-3xl md:text-5xl font-bold text-[#D97F61] leading-tight">
              Ready to make your <br />
              mark in construction? <br />
              <span className="text-[#455A64]">Apply today</span> and <br />
              let’s build together!
            </p>
          </div>
        </div>
      </section>

      {/* OPENING POSITIONS */}
      <section>
        <h2 className="text-3xl font-semibold text-center bg-[#061F3E] text-white py-3 mt-5">
          OPENING POSITIONS
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-10 py-10 mb-5">

          <div className="text-center shadow-lg p-6 rounded-lg">
            <img src="/image36.png" alt="" className="w-full h-52 object-cover rounded-md" />
            <div className="mt-4 space-y-2">
              <p><span className="font-semibold">Position :</span> Quality Engineer</p>
              <p><span className="font-semibold">Experience :</span> 0 - 2 Years</p>
              <p><span className="font-semibold">Location :</span> Visakhapatnam</p>
            </div>
          </div>

          <div className="text-center shadow-lg p-6 rounded-lg">
            <img src="/image37.png" alt="" className="w-full h-52 object-cover rounded-md" />
            <div className="mt-4 space-y-2">
              <p><span className="font-semibold">Position :</span> Safety Engineer</p>
              <p><span className="font-semibold">Experience :</span> 0 - 2 Years</p>
              <p><span className="font-semibold">Location :</span> Visakhapatnam</p>
            </div>
          </div>

          <div className="text-center shadow-lg p-6 rounded-lg">
            <img src="/image38.png" alt="" className="w-full h-52 object-cover rounded-md" />
            <div className="mt-4 space-y-2">
              <p><span className="font-semibold">Position :</span> Safety Engineer</p>
              <p><span className="font-semibold">Experience :</span> 0 - 2 Years</p>
              <p><span className="font-semibold">Location :</span> Visakhapatnam</p>
            </div>
          </div>

          <div className="text-center shadow-lg p-6 rounded-lg">
            <img src="/image39.png" alt="" className="w-full h-52 object-cover rounded-md" />
            <div className="mt-4 space-y-2">
              <p><span className="font-semibold">Position :</span> Building Engineer</p>
              <p><span className="font-semibold">Experience :</span> 0 - 2 Years</p>
              <p><span className="font-semibold">Location :</span> Visakhapatnam</p>
            </div>
          </div>

        </div>
      </section>

      {/* APPLY FORM */}
    <section>
    <h2 className="text-3xl font-semibold text-center bg-[#061F3E] text-white py-3 mt-5   ">
       APPLY FOR THE POSTION</h2>
        <div className="max-w-6xl mx-auto px-12 py-10">
    
      <h2 className="text-2xl font-semibold mb-6">Personal Information</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        <input
          type="text"
          placeholder="First Name"
          className="border border-gray-400 px-4 py-2 w-full "
        />

        <input
          type="text"
          placeholder="Middle Name"
          className="border border-gray-400 px-4 py-2 w-full "
        />

        <input
          type="text"
          placeholder="Last Name"
          className="border border-gray-400 px-4 py-2 w-full "
        />

        <input
          type="date"
          className="border border-gray-400 px-4 py-2 w-full  "
        />

        <select className="border border-gray-400 px-4 py-2 w-full ">
          <option>Gender</option>
          <option>Male</option>
          <option>Female</option>
        </select>

        <input
          type="text"
          placeholder="Contact No"
          className="border border-gray-400 px-4 py-2 w-full "
        />

       <input
          type="email"
          placeholder="Email"
          className="border border-gray-400 px-4 py-2 w-full h-10 "
        />


        <textarea
          placeholder="Address"
          rows="4"
          className="border border-gray-400 px-4 py-2 w-full outline-none md:col-span-2 "
        ></textarea>

      </div>

 
      <h2 className="text-2xl font-semibold mt-12 mb-6">Education</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <input
          type="text"
          placeholder="Qualification"
          className="border border-gray-400 px-4 py-2 w-full "
        />

        <input
          type="text"
          placeholder="Year of Passout"
          className="border border-gray-400 px-4 py-2 w-full "
        />

        <input
          type="text"
          placeholder="Stream"
          className="border border-gray-400 px-4 py-2 w-full "
        />
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">

        <div>
          <h3 className="text-xl font-semibold mb-4">Apply For</h3>
          <select className="border border-gray-400 px-4 py-2 w-full ">
            <option>Positions</option>
            <option>Quality Engineer</option>
            <option>Safety Engineer</option>
            <option>Building Engineer</option>
          </select>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">Resume</h3>
          <div className="flex">
            <label className="bg-gray-300 px-6 py-2 font-medium cursor-pointer border border-gray-400">
              UPLOAD
              <input type="file" className="hidden" />
            </label>

            <input
              type="text"
              className="border border-gray-400 flex-1 px-3 outline-none"
              readOnly
            />
          </div>
        </div>

      </div>

   
      <div className="flex justify-center mt-12">
        <button className="bg-teal-500 hover:bg-teal-600 text-white px-12 py-2 rounded-full ">
          SUBMIT
        </button>
      </div>

    </div>
  </section>

    </div>
  );
};

export default memo(Career);

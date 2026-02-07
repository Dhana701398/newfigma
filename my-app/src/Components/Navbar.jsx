

import { memo, useState } from "react";


const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="fixed w-full z-10 flex flex-col md:flex-row justify-between items-center px-8 md:px-10 md:text-[18px] font-sans font-semibold bg-[#FBF5DF] h-auto md:h-[80px] shadow-md gap-4 md:gap-0 cursor-pointer ">

      
      <div className="flex w-full md:w-auto justify-between items-center">

     
        <div className={`${menuOpen ? "flex" : "hidden"} md:flex flex-col md:flex-row flex-wrap justify-center md:justify-start gap-4 md:gap-9 text-black`}>
          <a href="#home" className="hover:underline underline-offset-6 decoration-2">Home</a>
          <a href="#about" className="hover:underline underline-offset-6 decoration-2">About</a>
          <a href="#projects" className="hover:underline underline-offset-6 decoration-2">Projects</a>
          <a href="#services" className="hover:underline underline-offset-6 decoration-2">Services</a>
          <a href="#career" className="hover:underline underline-offset-6 decoration-2">Career</a>
        </div>

        <button 
          className="md:hidden text-2xl ml-4"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

     
      <div className="flex items-center w-full md:w-[290px] border border-[#5A5A5A] rounded-full overflow-hidden">
        <input
          type="text"
          placeholder="Search by Keywords"
          className="flex-1 text-[15px] pl-4 py-2 outline-none"
        />
       <img
           src="./Vector.png"
        alt="search"
        className="w-9 h-10 bg-[#1C4D74] p-2 rounded-r-full"
      />
      </div>

    </div>
  );
};

export default memo(Navbar);
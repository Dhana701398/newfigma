import { memo } from "react";
import { Facebook, Twitter, Instagram } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const Home = () => {
  return (
    <div>
      <div className="relative mt-24 " id="home">

        <img
          src="/img1.png"
          alt="hero"
          className="w-full h-[400px] sm:h-[500px] md:h-[670px] object-cover"
        />

        <div className="absolute inset-0 flex justify-center items-start px-4">
          <h2 className="text-xl sm:text-2xl md:text-4xl text-white text-center font-bold bg-black/40 py-4 px-6 md:px-12 md:mt-10 w-full">
            Where your dream home becomes <br />
            our blueprint for success.
          </h2>
        </div>

        <div className="absolute top-24 sm:top-32 md:top-40 right-4 md:right-10 bg-black/40 p-3 rounded-xl space-y-4">

          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center mb-7">
            <Facebook size={28} className="text-white" />
          </div>

          <div className="w-10 h-10 bg-sky-500 rounded-xl flex items-center justify-center mb-7">
            <Twitter size={28} className="text-white" />
          </div>

          <div className="w-10 h-10 bg-pink-600 rounded-xl flex items-center justify-center mb-7">
            <Instagram size={28} className="text-white" />
          </div>

          <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
            <FaWhatsapp size={28} className="text-white" />
          </div>

        </div>

      </div>
    </div>
  );
};

export default memo(Home);

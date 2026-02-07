import { memo } from "react";
import { Building, TrendingUp, Users, Clock, Award, Circle } from "lucide-react";

const Services = () => {

  const services = [
    { img: "/img2.png", title: "Building Constructions" },
    { img: "/img3.png", title: "Gated Communities" },
    { img: "/img4.png", title: "Modern Villas" },
    { img: "/img4.png", title: "Factory Constructions" },
    { img: "/img5.png", title: "Renovation" },
    { img: "/img6.png", title: "Map Projects" },
  ];

  const expertise = [
    { img: "/image14.png", title: "Constructions" },
    { img: "/image15.png", title: "Planning" },
    { img: "/image16.png", title: "Building" },
    { img: "/image17.png", title: "Architecture" },
  ];

  return (
    <div id="services" className="pt-[80px]">

      {/* ================= OUR SERVICES ================= */}
      <h2 className="text-3xl font-semibold text-center bg-[#061F3E] text-white py-3 mt-10 shadow-md">
        OUR SERVICES
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-16 px-6 gap-10 max-w-6xl mx-auto">
        {services.map((item, index) => (
          <div
            key={index}
            className="relative w-full max-w-[290px] h-[420px] mx-auto border rounded-xl shadow-lg bg-white"
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-[250px] object-cover rounded-t-xl"
            />

            <h2 className="text-xl font-semibold pl-8 bg-[#DEF1FF] py-2">
              {item.title}
            </h2>

            <p className="text-lg pl-8 pr-4 mt-2">
              From vision to reality, we construct your dreams.
            </p>

            <button className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-[#1D3A76] text-white rounded-lg px-4 py-1">
              View more
            </button>
          </div>
        ))}
      </div>

      {/* ================= SUCCESS GROWTH ================= */}
      <section className="mt-16">
        <h2 className="text-3xl font-semibold text-center bg-[#061F3E] text-white py-3 shadow-md">
          SUCCESS GROWTH
        </h2>

        <div className="flex flex-wrap justify-center gap-10 mt-16 px-6">
          <Stat icon={<Building size={42} />} value="20+" label="PROJECTS" />
          <Stat icon={<TrendingUp size={42} />} value="100+" label="GROWTH RATIO" />
          <Stat icon={<Users size={42} />} value="200+" label="HAPPY CLIENTS" />
          <Stat icon={<Clock size={42} />} label="ON TIME DELIVERY" />
          <Stat icon={<Award size={42} />} label="HIGH QUALITY" />
        </div>
      </section>

      {/* ================= EXPERTISE PROJECTS ================= */}
      <section>
        <h2 className="text-3xl font-semibold text-center bg-[#061F3E] text-white py-3 mt-10 shadow-md">
          EXPERTISE PROJECTS
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-6 max-w-6xl mx-auto mt-16 mb-4">
          <ProjectCard img="/img8.png" title="Apartments" />
          <ProjectCard img="/img9.png" title="Villas" />
        </div>

        <div className="flex justify-center gap-2 mb-12">
          <Circle size={14} />
          <Circle size={14} />
          <Circle size={14} />
          <Circle size={14} />
        </div>
      </section>

      {/* ================= GET A QUOTE ================= */}
      <section className="bg-gradient-to-b from-pink-100 to-white py-16">
        <h2 className="text-3xl font-semibold text-center bg-[#061F3E] text-white py-3 shadow-md">
          GET A QUOTE
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 px-6 max-w-6xl mx-auto mt-16">

          {/* LEFT SIDE */}
          <div>
            <h2 className="text-2xl font-semibold font-serif leading-snug mb-8">
              We Are Expert In This Field <br />
              Since Almost 10 Years.
            </h2>

            <div className="grid grid-cols-2 gap-6">
              {expertise.map((item, index) => (
                <div key={index} className="border bg-white p-6 rounded-lg flex flex-col items-center shadow-sm">
                  <img src={item.img} alt={item.title} className="w-12 mb-3" />
                  <p className="font-semibold">{item.title}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE FORM */}
          <div className="bg-[#2C4D60] p-8 md:p-10 rounded-xl w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <FormInput placeholder="First Name" />
              <FormInput placeholder="Last Name" />
              <FormInput placeholder="Contact No" />
              <FormInput type="email" placeholder="Email ID" />
            </div>

            <textarea
              placeholder="Message"
              className="border-2 border-white/80 bg-transparent text-white placeholder-white text-sm p-3 rounded-sm outline-none w-full mt-6 h-24 resize-none"
            ></textarea>

            <div className="flex justify-center mt-6">
              <button className="bg-[#3490DA] hover:bg-blue-600 transition text-white px-6 py-2 rounded-lg text-lg">
                Submit
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= HAPPY CLIENTS ================= */}
      <section className="bg-[#FAF9F6] pb-20">
        <h2 className="text-3xl font-semibold text-center bg-[#061F3E] text-white py-3 mt-10 shadow-md">
          OUR HAPPY CLIENTS
        </h2>

        <div className="flex flex-col md:flex-row gap-8 justify-center mt-20 px-6">
          <ClientCard
            img="/image18.png"
            name="Eliana Asher"
            role="Software Engineer"
            location="Vizag, CBM Compound"
          />
          <ClientCard
            img="/image19.png"
            name="Jessy Johnson"
            role="Business Owner"
            location="Hyderabad, NTPC"
          />
        </div>

        <img src="/Vector3.png" alt="" className="mx-auto mt-5 w-6" />
      </section>

    </div>
  );
};

/* ================= SMALL COMPONENTS ================= */

const Stat = ({ icon, value, label }) => (
  <div className="w-[180px] h-[180px] bg-gradient-to-r from-[#3490DA] to-[#1C4D74] rounded-full flex flex-col items-center justify-center text-white shadow-xl text-center">
    {icon}
    {value && <h2 className="text-3xl font-bold mt-2">{value}</h2>}
    <p className="text-sm font-semibold mt-2">{label}</p>
  </div>
);

const ProjectCard = ({ img, title }) => (
  <div className="relative">
    <img src={img} alt={title} />
    <button className="absolute top-[70%] left-1/2 -translate-x-1/2 border px-4 bg-white py-1 rounded-lg">
      {title}
    </button>
  </div>
);

const FormInput = ({ type = "text", placeholder }) => (
  <input
    type={type}
    placeholder={placeholder}
    className="border-2 border-white/80 bg-transparent text-white placeholder-white text-sm p-3 rounded-sm outline-none"
  />
);

const ClientCard = ({ img, name, role, location }) => (
  <div className="flex flex-col sm:flex-row items-center gap-6 bg-white p-6 rounded-xl shadow-md">
    <img src={img} alt={name} className="w-[200px] h-[150px] object-cover rounded-lg" />
    <div>
      <h2 className="text-xl font-semibold">{name}</h2>
      <p className="text-sm text-gray-600">{role}</p>
      <p className="text-sm mt-2">{location}</p>
    </div>
  </div>
);

export default memo(Services);

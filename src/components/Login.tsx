import { HiOutlineMailOpen } from "react-icons/hi";
import { IoLockClosedOutline } from "react-icons/io5";
import { FaArrowRightLong } from "react-icons/fa6";
import { SlGraph } from "react-icons/sl";
import GradientText from "./ui-components/GradientText";
import LogoLoop from "./ui-components/LogoLoop";
import { FcGraduationCap } from "react-icons/fc";
import { LiaCertificateSolid } from "react-icons/lia";
import { FaMedal, FaMedapps } from "react-icons/fa6";

const techLogos = [
  { node: <FcGraduationCap />, title: "React", href: "#" },
  { node: <LiaCertificateSolid />, title: "Next.js", href: "#" },
  { node: <FaMedal />, title: "TypeScript", href: "#" },
  { node: <FaMedapps />, title: "Tailwind CSS", href: "#" },
];

const Login = () => {
  return (
    <div className="h-screen w-full bg-black flex justify-center items-center text-white sm:grid grid-cols-2">
      {/* Left-side image */}
      <div
        className="relative w-full h-full hidden sm:flex justify-center items-center overflow-hidden"
        id="left-side"
      >
        <video
          src="/images/bg-video.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />

        <div className="relative z-10">
          <GradientText
            colors={["#5227FF", "#FF9FFC", "#B497CF"]}
            animationSpeed={3}
            showBorder={false}
            className="custom-class"
          >
            Ai Powered College Management System
          </GradientText>

          <h1 className="text-white text-3xl font-bitcount pl-5">
            Guiding Future Generations with the Intelligence of AI.
          </h1>
        </div>

        <div className="bottom-2 overflow-hidden h-fit w-full flex justify-center items-center absolute">
          {/* Basic horizontal loop */}
          <LogoLoop
            logos={techLogos}
            speed={100}
            direction="left"
            logoHeight={30}
            gap={60}
            hoverSpeed={0}
            scaleOnHover
            fadeOut
            fadeOutColor="#000"
            ariaLabel="Technology partners"
          />
        </div>
      </div>

      {/* Right-side login */}
      <div className="w-full px-7 flex flex-col justify-center gap-4">
        <div className="w-full flex-col items-center">
          <img
            src="/images/kaizen logo-transparent.png"
            alt="kAIzen"
            className="w-38 h-auto"
          />
          <p className="text-white text-xs flex items-center">
            Continuous Growth!
            <SlGraph size={20} className="ml-2" />
          </p>
        </div>

        <div className="text-white text-2xl font-bold mt-4">
          <h1 className="text-white text-2xl font-bold">Welcome back</h1>
          <p className="text-gray-300 text-[14px] font-weight-light mt-2">
            Sign in to your account to continue.
          </p>
        </div>

        <div className="mt-5">
          <p className="text-[14px]">College Email, Username or Register No.</p>
          <span className="flex items-center border border-gray-500 rounded-md px-3 py-2 mt-3 focus:outline-none focus:border-blue-500">
            <HiOutlineMailOpen size={25} color="white" />
            <input
              type="text"
              placeholder="Enter your email or username"
              className="w-full h-[40px] bg-black ml-2 focus:outline-none border-none"
            />
          </span>

          <span className="flex justify-between items-center mt-5">
            <p className="text-[14px]">Password</p>
            <a href="#" className="hover:underline text-[14px]">
              Forgot Password?
            </a>
          </span>

          <span className="flex items-center border border-gray-500 rounded-md px-3 py-2 mt-2 focus:outline-none focus:border-blue-500">
            <IoLockClosedOutline size={25} color="white" />
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full h-[40px] bg-black ml-2 focus:outline-none border-none"
            />
          </span>

          <button className="w-full bg-white text-black py-3 px-4 rounded-md mt-5 hover:bg-gray-300 transition duration-300 flex justify-center items-center gap-2">
            Sign In <FaArrowRightLong />
          </button>
        </div>

        <div className="flex justify-center items-center mt-5">
          <p className="text-[14px] mt-5">
            New to the System ?{" "}
            <span className="hover:underline cursor-pointer text-gray-300">
              On-board Here
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

import mobileBackground from "../assets/images/bg-intro-mobile.svg";
import desktopBackround from "../assets/images/bg-intro-desktop.svg";
import phone from "../assets/images/image-mockups.png";

export default function Home() {
  return (
    <main
      id="home"
      className="flex flex-col  md:flex-row-reverse items-center p-10 md:h-[99vh] gap-20 w-[100vw] relative overflow-hidden "
    >
      <img
        className="block md:hidden w-[100vw] -z-10 absolute "
        src={mobileBackground}
        alt="background"
      />
      <img
        className="hidden md:block md:absolute right-[-40%] top-[-10%] -z-10  "
        src={desktopBackround}
        alt="background"
      />
      <img className="w-[500px] md:w-[50vw] " src={phone} alt="Phone Image" />
      <div className="flex flex-col items-center text-center gap-5 md:text-left md:items-start md:pl-[30] ">
        <h1 className="text-5xl md:text-6xl ">
          Next Generation <br /> Digital Banking
        </h1>
        <p className="text-[#707070] ">
          Bank smarter, live better — manage your money with ease and security.
          Your future starts here with banking built for speed, trust, and
          convenience.
        </p>
        <button className="block bg-[linear-gradient(48deg,_hsl(192,69%,51%)_5%,_hsl(136,64%,51%)_95%)]  px-8 py-2 rounded-full text-white hover:text-[#c6c6c6] ">
          Request Invite
        </button>
      </div>
    </main>
  );
}

import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { RiPagesLine } from "react-icons/ri";
import Commands from './Commands';
import Banner from './Banner';

const Layout = () => {
  return (
    <>
      <div className='bg-[rgba(87,89,221,0.1)] border-2 border-[rgba(87,89,221,0.7)] m-auto my-4 w-[98vw] h-[95vh] rounded-lg text-white font-mono shadow-lg flex flex-col'>

        {/* Navbar */}
        <div className='flex items-center justify-between px-4 py-5 md:py-5  shrink-0'>
          <span className='text-[13px] sm:text-[20px] md:text-2xl drop-shadow-[0_0_ 4px_white]'>
            Rahul-Sabharwall@Portfolio:~$
          </span>
          <div className='flex gap-2 md:gap-4 text-[15px] sm:text-[20px] md:text-2xl'>
            <a href="https://github.com/Rahul-Sabharwall/WebDev" className='drop-shadow-[0_0_4px_white]'><FaGithub /></a>
            <a href="https://www.linkedin.com/in/rahul-sabharwal-149360326/" className='drop-shadow-[0_0_4px_white]'><FaLinkedin /></a>
            <a href="https://www.instagram.com/sabharwall_rahul/" className='drop-shadow-[0_0_4px_white]'><FaInstagram /></a>
            <a href="CV_Rahul_Sabharwall.pdf" className='drop-shadow-[0_0_4px_white]'><RiPagesLine /></a>
          </div>
        </div>

        {/* Divider */}
        <div className='h-[2px] bg-[rgba(87,89,221,0.7)] w-full shrink-0'></div>

        {/* Navbar Ends Here */}

        {/* Scrollable Terminal Area */}
        <div className='flex-1 overflow-y-auto px-4 py-2 scrollbar-hide'>
          <Banner />
          <Commands />
        </div>

      </div>
    </>
  );
};

export default Layout;

import React from 'react';

const Banner = () => {
    return (
        // <div className="text-white px-4 py-2 w-full overflow-hidden scale-[0.65] sm:scale-[0.8] md:scale-100 origin-top">

        <div className="text-white px-4 py-2 overflow-x-auto w-full scrollbar-hide">

            <pre
                className="
    whitespace-pre 
    font-mono 
    leading-none 
    text-[3vw]
    sm:text-[10px]          
    md:text-[15px]
    sm:hidden 
    md:ml-[4ch] 
    mt-4 md:mt-7 lg:mt-10
    py-5
    overflow-x-hidden
  "
            >
                {`██████╗  █████╗ ██╗  ██╗██╗   ██╗██╗         
██╔══██╗██╔══██╗██║  ██║██║   ██║██║         
██████╔╝███████║███████║██║   ██║██║         
██╔══██╗██╔══██║██╔══██║██║   ██║██║         
██║  ██║██║  ██║██║  ██║╚██████╔╝███████╗    
╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝ ╚══════╝`}
            </pre>

            {/* DESKTOP ASCII (Full Version) */}
            <pre
                className="
    whitespace-pre 
    font-mono 
    leading-none 
    hidden 
    sm:block 
    text-[1vw]
    sm:text-[8px]          
            md:text-[13px]
    overflow-x-auto 
    overflow-y-hidden
    ml-[2ch] sm:ml-[4ch] md:ml-[6ch]
    mt-4 md:mt-7 lg:mt-10
  "
            >
                {`██████╗  █████╗ ██╗  ██╗██╗   ██╗██╗         
██╔══██╗██╔══██╗██║  ██║██║   ██║██║         
██████╔╝███████║███████║██║   ██║██║         
██╔══██╗██╔══██║██╔══██║██║   ██║██║         
██║  ██║██║  ██║██║  ██║╚██████╔╝███████╗    
╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝ ╚══════╝

`}
            </pre>

            <pre className="hidden 
            sm:block 
            whitespace-pre 
            font-mono 
            leading-none 
            text-[1vw] 
            sm:text-[8px]          
            md:text-[13px]
            ml-[4ch] 
            sm:ml-[8ch] 
            md:ml-[14ch] 
            mt-4 
            md:mt-7 
            lg:mt-10">

                {`███████╗ █████╗ ██████╗ ██╗  ██╗ █████╗ ██████╗ ██╗    ██╗ █████╗ ██╗     ██╗     
██╔════╝██╔══██╗██╔══██╗██║  ██║██╔══██╗██╔══██╗██║    ██║██╔══██╗██║     ██║     
███████╗███████║██████╔╝███████║███████║██████╔╝██║ █╗ ██║███████║██║     ██║     
╚════██║██╔══██║██╔══██╗██╔══██║██╔══██║██╔══██╗██║███╗██║██╔══██║██║     ██║     
███████║██║  ██║██████╔╝██║  ██║██║  ██║██║  ██║╚███╔███╔╝██║  ██║███████╗███████╗
╚══════╝╚═╝  ╚═╝╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝ ╚══╝╚══╝ ╚═╝  ╚═╝╚══════╝╚══════╝`}
            </pre>

        </div>
    );
};

export default Banner;

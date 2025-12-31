import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

const commands = {
  help: (
    <div className="text-white leading-6 ml-5 md:ml-28">
      <p>
        <span className="text-[#9c9ef7] drop-shadow-[0_0_6px_#9c9ef7]">
          about
        </span>
        <br />
        <span className="ml-4 text-gray-300">↳ Who am i?</span>
      </p>
      <p>
        <span className="text-[#9c9ef7] drop-shadow-[0_0_6px_#9c9ef7]">
          social
        </span>
        <br />
        <span className="ml-4 text-gray-300">
          ↳ Wanna know social networks?
        </span>
      </p>
      <p>
        <span className="text-[#9c9ef7] drop-shadow-[0_0_6px_#9c9ef7]">
          projects
        </span>
        <br />
        <span className="ml-4 text-gray-300">↳ Coding projects?</span>
      </p>
      <p>
        <span className="text-[#9c9ef7] drop-shadow-[0_0_6px_#9c9ef7]">
          Contact
        </span>
        <br />
        <span className="ml-4 text-gray-300">↳ My email?</span>
      </p>
      <p>
        <span className="text-[#9c9ef7] drop-shadow-[0_0_6px_#9c9ef7]">
          history
        </span>
        <br />
        <span className="ml-4 text-gray-300">↳ History</span>
      </p>
      <p>
        <span className="text-[#9c9ef7] drop-shadow-[0_0_6px_#9c9ef7]">
          help
        </span>
        <br />
        <span className="ml-4 text-gray-300">
          ↳ Displays this help message.
        </span>
      </p>
      <p>
        <span className="text-[#9c9ef7] drop-shadow-[0_0_6px_#9c9ef7]">
          sudo
        </span>
        <br />
        <span className="ml-4 text-gray-300">↳ Don't do this!</span>
      </p>
      <p>
        <span className="text-[#9c9ef7] drop-shadow-[0_0_6px_#9c9ef7]">
          clear
        </span>
        <br />
        <span className="ml-4 text-gray-300">↳ Clear the terminal!</span>
      </p>
    </div>
  ),

  about: (
    <div className="flex flex-col gap-1 sm:gap-2 md:gap-5 md:ml-28">
      <span className="text-sm px-2 sm:text-lg md:text-xl">
        Hey, I'm Rahul Sabharwall. 👊
      </span>
      <span className="text-sm px-2 sm:text-lg md:text-xl">
        ⚙ I'm a Computer Hardware Enginner but passionate about fullstack Web
        development.
      </span>
      <span className="text-sm px-2 sm:text-lg md:text-xl">
        💻 Always excited towards new learnings and building projects.
      </span>
      <span className="text-sm px-2 sm:text-lg md:text-xl">
        📄 Experienced in building responsive websites using REACT and Tailwind.
      </span>
      <span className="text-sm px-2 sm:text-lg md:text-xl">
        🗄 If you wanna check my projects than Type:{' '}
        <span>projects</span>
      </span>
      <span className="text-sm px-2 sm:text-lg md:text-xl">
        📩 Got a project? I’m open to teaming up! Type:{' '}
        <span>contact</span>
      </span>
    </div>
  ),

  social: (
    <div className="flex flex-col sm:gap-2 md:gap-5 md:ml-28">
      <a
        href="https://github.com/Rahul-Sabharwall/WebDev"
        target="_blank"
        className="text-white hover:underline text-sm px-[6px] sm:text-lg md:text-xl"
      >
        https://github.com/Rahul-Sabhrwall
      </a>
      <a
        href="https://www.linkedin.com/in/rahul-sabharwal-149360326/"
        target="_blank"
        className="text-white hover:underline text-sm px-[6px] sm:text-lg md:text-xl"
      >
        https://www.linkedin.com/in/rahul-sabharwal
      </a>
      <a
        href="https://www.instagram.com/sabharwall_rahul/"
        className="text-white hover:underline text-sm px-[6px] sm:text-lg md:text-xl"
      >
        https://www.instagram.com/sabharwall_rahul
      </a>
    </div>
  ),

  projects: (
    <div className="md:ml-28 flex flex-col gap-3 text-sm sm:text-base text-white">
      <p className="text-[#9c9ef7] drop-shadow-[0_0_6px_#9c9ef7]">
        📦 Here's a list of my featured projects:
      </p>

      <div>
        <span className="font-semibold text-purple-400">🎵 Spotify UI Clone</span>
        <p className="ml-4 text-gray-300">
          A fully functional, client-side clone of the Spotify web player built
          using HTML, CSS, and Vanilla JavaScript. This project mimics the
          Spotify user interface, enabling users to browse albums, control
          playback, adjust volume, and navigate through a sleek sidebar — all
          without using any libraries or frameworks.
        </p>
        <p className="ml-4">
          <a
            href="https://github.com/Rahul-Sabharwall/WebDev/tree/main/Spotify-UI-Clone"
            target="_blank"
            className="text-blue-400 underline"
          >
            GitHub
          </a>
        </p>
      </div>

      <div>
        <span className="font-semibold text-purple-400">🐦 Twitter UI Clone</span>
        <p className="ml-4 text-gray-300">
          A fully responsive X (formerly Twitter) UI clone created using HTML5,
          Tailwind CSS, and custom utility classes. This project replicates the
          core user interface of X's home feed, sidebar, and trending panel,
          focusing on layout accuracy, responsiveness, and pixel-perfect design
          using Tailwind's utility-first approach.
        </p>
        <p className="ml-4">
          <a
            href="https://github.com/Rahul-Sabharwall/WebDev/tree/main/X-UI-Clone"
            target="_blank"
            className="text-blue-400 underline"
          >
            GitHub
          </a>
        </p>
      </div>

      <div>
        <span className="font-semibold text-purple-400">🌦️ Weather App</span>
        <p className="ml-4 text-gray-300">
          The Weather App is a full-stack web application developed with the
          MERN stack (MongoDB, Express, React, Node.js) and styled using
          Tailwind CSS. It leverages a real-time weather API to provide accurate
          forecasts for any city worldwide. Users can search for locations and
          instantly view details such as temperature, humidity, wind speed, and
          weather conditions. The project emphasizes scalable architecture, API
          integration, and state management in React, along with secure backend
          routing and data handling using Node.js and Express. MongoDB is used
          for storing search history and user preferences, making the experience
          more personalized. With a modern and responsive UI powered by Tailwind
          CSS, the app delivers both performance and accessibility across all
          devices.
        </p>
        <p className="ml-4">
          <a
            href="https://github.com/Rahul-Sabharwall/WebDev/tree/main/Weather-App"
            target="_blank"
            className="text-blue-400 underline"
          >
            GitHub
          </a>
        </p>
      </div>

      <div>
        <span className="font-semibold text-purple-400">📝 .Blog Platform</span>
        <p className="ml-4 text-gray-300">
          The .Blog is a full-stack blogging web application built using
          React.js, Tailwind CSS, Node.js, Express, and MongoDB. It serves as a
          modern and dynamic platform where users can register, log in, and
          create, edit, or delete their own blog posts. Each blog is securely
          linked to its author profile using JWT authentication. The project
          emphasizes scalable architecture, clean UI design, and secure data
          handling, making it a solid foundation for personal or community
          blogging platforms.
        </p>
        <p className="ml-4">
          <a
            href="https://github.com/YourUsername/e-store"
            target="_blank"
            className="text-blue-400 underline"
          >
            GitHub
          </a>
        </p>
      </div>

      <div>
        <span className="font-semibold text-purple-400">
          🖥️ Terminal-style Portfolio
        </span>
        <p className="ml-4 text-gray-300">
          This terminal-style portfolio you're viewing now. Styled with React +
          Tailwind, a full stack MERN project with feedbacks.
        </p>
        <p className="ml-4">
          <a href="" target="_blank" className="text-blue-400 underline">
            GitHub
          </a>
        </p>
      </div>

      <div>
        <span className="font-semibold text-purple-400">🛒 E-Store Platform</span>
        <p className="ml-4 text-gray-300">
          The E-Store is a full-stack shopping web application built using
          HTML5, CSS3, MongoDB, Express, Node.js. It serves as a modern,
          dynamic e-commerce platform where users can browse products, add them
          to a cart, and proceed to checkout. This project focuses on building a
          scalable architecture for online retail systems with dynamic routing,
          state management, and secure user authentication.
        </p>
        <p className="ml-4">
          <a
            href="https://github.com/YourUsername/e-store"
            target="_blank"
            className="text-blue-400 underline"
          >
            GitHub
          </a>
        </p>
      </div>
    </div>
  ),

  contact: (
    <div className="md:ml-28">
      <span className="text-[#9c9ef7] text-sm px-2 sm:text-lg md:text-xl">
        🤝🏻 Connect with me Here:{' '}
        <span className="text-white drop-shadow-[0_0_4px_white]">
          rahulsabharwall.dev@gmail.com
        </span>
      </span>
    </div>
  ),

  sudo: (
    <div className="md:ml-28">
      <span className="text-[#9c9ef7] text-sm px-2 sm:text-lg md:text-xl">
        Aww, You are not admin
      </span>
    </div>
  ),

  skills: 'HTML, CSS, JavaScript, React, Tailwind, Node.js, Express, MongoDB',
};

const Commands = () => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);

  const handleCommand = (e) => {
    if (e.key === 'Enter') {
      const command = input.trim().toLowerCase();
      let response;

      if (command === 'clear') {
        setHistory([]);
        setInput('');
        return;
      }

      if (command === 'sudo') {
        window.location.href =
          'https://youtu.be/34Na4j8AVgA?si=oZNimXYBMgjYix7C';
        return;
      }

      if (command === 'history') {
        const previousCommands = history
          .map((item) => item.command)
          .join(', ');
        response = (
          <div className="text-[#9c9ef7] text-sm px-2 sm:text-lg md:text-xl md:ml-28">
            ↳ {previousCommands || 'No previous commands yet.'}
          </div>
        );
      } else {
        response = commands[command] || `Command not found: ${command}`;
      }

      setHistory([...history, { command, response }]);
      setInput('');
    }
  };

  return (
    <>
      <div className="text-white text-center font-mono my-4">
        <span className="text-[#9c9ef7] text-lg sm:text-xl md:text-2xl drop-shadow-[0_0_6px_#9c9ef7]">
          Welcome to my portfolio! - Type{' '}
          <span className="text-white drop-shadow-[0_0_4px_white]">help</span>{' '}
          for a list of supported commands.
        </span>
      </div>

      <div className="text-white pt-4 font-mono">
        {history.map((item, idx) => (
          <div key={idx} className="mb-2">
            <div className="drop-shadow-[0_0_6px_#9c9ef7] pl-[4px] text-[15px] sm:text-xl md:text-2xl md:ml-20">
              Rahul-Sabharwall@Portfolio:~${' '}
              <span className="text-[#9c9ef7] ">{item.command}</span>
            </div>
            <div className="pl-4">{item.response}</div>
          </div>
        ))}

        <div className="flex items-center">
          <span className="drop-shadow-[0_0_4px_white] pl-[4px] text-[15px] sm:text-xl md:text-2xl md:ml-20">
            Rahul-Sabharwall@Portfolio:~$
          </span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleCommand}
            className="bg-transparent outline-none min-w-9 text-[#9c9ef7] drop-shadow-[0_0_4px_white] ml-2 flex-1 text-[15px] sm:text-xl md:text-2xl"
            autoFocus
          />
        </div>
      </div>
    </>
  );
};

export default Commands;

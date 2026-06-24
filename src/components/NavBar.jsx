const NavBar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 md:p-8 p-4 flex justify-between items-center mix-blend-difference select-none">
      <div className="text-white font-sans font-extrabold tracking-tighter text-xl uppercase">
        Isaac Leigh
      </div>
      <a 
        href="https://cal.com/issac-leigh/30min" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="text-white hover:text-cyan-400 font-sans text-[10px] uppercase tracking-widest font-bold border border-white hover:border-cyan-400 rounded-full px-5 py-2.5 transition-all duration-300 bg-black/50 backdrop-blur-sm cursor-pointer"
      >
        Let's Chat
      </a>
    </nav>
  );
};

export default NavBar;

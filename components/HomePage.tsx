import React from 'react';

const HomePage: React.FC = () => {
  return (
    <section className="flex items-center justify-center min-h-[calc(100vh-8rem)] text-center">
      <div className="max-w-3xl animate-fade-in-up">
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white">
          Automating Complexity,
          <br />
          <span className="text-cyan-400">Delivering Simplicity.</span>
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-neutral-400 max-w-2xl mx-auto">
          I'm Toluwanimi Leigh, an AI Engineer and Business Operations Analyst. I specialize in developing and implementing AI-driven solutions to streamline business processes, identify opportunities for automation, and drive operational efficiency.
        </p>
        <div className="mt-10">
          <a
            href="mailto:issacleigh19@gmail.com"
            className="bg-cyan-500 text-white font-semibold py-3 px-8 rounded-lg hover:bg-cyan-600 transition-colors duration-300"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default HomePage;
